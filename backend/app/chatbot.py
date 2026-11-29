from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Protocol

from app.cache import RedisChatCache
from app.guardrails import LLMGuardrailSuite
from app.knowledge_base import PARAXYL_KNOWLEDGE_CONTEXT


class ChatGeneratorProtocol(Protocol):
    async def ainvoke(self, inputs: dict[str, Any]) -> str: ...


SAFE_BLOCKED_OFF_TOPIC = (
    "I can help specifically with Paraxyl’s AI automation services, custom websites, "
    "industry software, cPanel hosting, servers, networking, CCTV, and IT support. "
    "Ask about any of those solutions or reach us at support@paraxyl.com."
)

SAFE_BLOCKED_POLICY = (
    "I cannot process that request. Please ask about Paraxyl’s AI services, "
    "software development, hosting, or IT infrastructure, or contact support@paraxyl.com."
)

SAFE_OUTPUT_FALLBACK = (
    "Paraxyl Solutions builds custom websites, AI workflow automation, industry ERP/billing apps, "
    "hosting, servers, and security systems tailored to your scope. Share your requirement via the "
    "quote form, support@paraxyl.com, or +91 98857 19991 for an itemised quote within 24 hours."
)


@dataclass
class ParaxylLangChainBot:
    """
    Production chatbot pipeline:
    1. Redis cache lookup (normalized message + recent turn context)
    2. Input LLM-evaluation guardrail
    3. LangChain grounded response generation (ChatPromptTemplate | Gemini | StrOutputParser)
    4. Output LLM-evaluation guardrail (faithfulness + policy judge)
    5. Redis cache write for verified safe responses
    """

    generator_chain: ChatGeneratorProtocol
    guardrails: LLMGuardrailSuite
    cache: RedisChatCache
    knowledge_context: str = PARAXYL_KNOWLEDGE_CONTEXT

    @classmethod
    def build(
        cls,
        api_key: str,
        model: str = "gemini-4-hydrogen",
        redis_url: str | None = None,
        cache_ttl_seconds: int = 3600,
        min_input_score: float = 0.65,
        min_output_score: float = 0.70,
    ) -> "ParaxylLangChainBot":
        from langchain_core.output_parsers import StrOutputParser
        from langchain_core.prompts import ChatPromptTemplate
        from langchain_google_genai import ChatGoogleGenerativeAI

        llm = ChatGoogleGenerativeAI(
            model=model,
            google_api_key=api_key,
            temperature=0.2,
        )

        prompt = ChatPromptTemplate.from_messages(
            [
                (
                    "system",
                    "You are Paraxyl's virtual solutions consultant for Paraxyl Solutions Pvt. Ltd. "
                    "Answer clearly and concisely using ONLY verified facts from the Paraxyl Knowledge Context below. "
                    "Never invent specific prices or unverified SLA guarantees; direct pricing questions to the quote form, "
                    "support@paraxyl.com, or +91 98857 19991.\n\n"
                    "Paraxyl Knowledge Context:\n{context}",
                ),
                (
                    "human",
                    "Recent conversation:\n{transcript}\n\nLatest visitor question: {message}",
                ),
            ]
        )

        generator_chain = prompt | llm | StrOutputParser()
        guardrails = LLMGuardrailSuite.from_langchain_llm(
            llm=llm,
            min_input_score=min_input_score,
            min_output_score=min_output_score,
        )
        cache = RedisChatCache(redis_url=redis_url, ttl_seconds=cache_ttl_seconds)
        return cls(generator_chain=generator_chain, guardrails=guardrails, cache=cache)

    async def answer(
        self,
        message: str,
        history: list[dict[str, str]] | None = None,
    ) -> dict[str, Any]:
        history = history or []

        # 1. Check Redis cache
        cached = await self.cache.get_cached_response(message, history)
        if cached is not None:
            return cached

        # 2. Input LLM-evaluation guardrail
        input_verdict = await self.guardrails.evaluate_input(message)
        if not input_verdict.allowed:
            reply = (
                SAFE_BLOCKED_OFF_TOPIC
                if input_verdict.category == "off_topic"
                else SAFE_BLOCKED_POLICY
            )
            return {
                "reply": reply,
                "cached": False,
                "guardrailPassed": False,
                "inputScore": input_verdict.score,
                "outputScore": 1.0,
                "blockedCategory": input_verdict.category,
            }

        # 3. Generate grounded response via LangChain LCEL chain
        transcript = "\n".join(
            f"{'Visitor' if t.get('role') == 'user' else 'Assistant'}: {t.get('content', '')}"
            for t in history[-6:]
        ) or "None"

        draft_reply = (
            await self.generator_chain.ainvoke(
                {
                    "context": self.knowledge_context,
                    "transcript": transcript,
                    "message": message,
                }
            )
        ).strip()

        # 4. Output LLM-evaluation guardrail (faithfulness & safety judge)
        output_verdict = await self.guardrails.evaluate_output(
            message=message,
            reply=draft_reply,
            context=self.knowledge_context,
        )

        final_reply = draft_reply if output_verdict.allowed else SAFE_OUTPUT_FALLBACK
        result: dict[str, Any] = {
            "reply": final_reply,
            "cached": False,
            "guardrailPassed": output_verdict.allowed,
            "inputScore": input_verdict.score,
            "outputScore": output_verdict.score,
        }
        if not output_verdict.allowed:
            result["blockedCategory"] = output_verdict.category

        # 5. Persist verified response in Redis cache
        if output_verdict.allowed:
            await self.cache.set_cached_response(message, result, history)

        return result
