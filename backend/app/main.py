from __future__ import annotations

from typing import Literal

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.chatbot import ParaxylLangChainBot
from app.config import get_settings


class HistoryTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=1500)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    history: list[HistoryTurn] = Field(default_factory=list, max_length=10)


class ChatResponse(BaseModel):
    reply: str
    cached: bool
    guardrailPassed: bool
    inputScore: float
    outputScore: float
    blockedCategory: str | None = None


app = FastAPI(
    title="Paraxyl AI Chatbot Service",
    description="Python LangChain chatbot with LLM-evaluation guardrails and Redis caching.",
    version="1.0.0",
)

_bot_instance: ParaxylLangChainBot | None = None


def get_bot() -> ParaxylLangChainBot:
    global _bot_instance
    if _bot_instance is None:
        settings = get_settings()
        if not settings.gemini_api_key or settings.gemini_api_key == "MY_GEMINI_API_KEY":
            raise HTTPException(
                status_code=503,
                detail="GEMINI_API_KEY is not configured on the Python chatbot service.",
            )
        _bot_instance = ParaxylLangChainBot.build(
            api_key=settings.gemini_api_key,
            model=settings.gemini_model,
            redis_url=settings.redis_url,
            cache_ttl_seconds=settings.cache_ttl_seconds,
            min_input_score=settings.input_guardrail_min_score,
            min_output_score=settings.output_guardrail_min_score,
        )
    return _bot_instance


@app.get("/api/health")
async def health_check() -> dict[str, str | bool]:
    settings = get_settings()
    return {
        "ok": True,
        "service": "paraxyl-python-langchain-chatbot",
        "model": settings.gemini_model,
        "redisConfigured": bool(settings.redis_url),
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(payload: ChatRequest) -> ChatResponse:
    bot = get_bot()
    history_dicts = [turn.model_dump() for turn in payload.history]
    result = await bot.answer(message=payload.message.strip(), history=history_dicts)
    return ChatResponse(**result)
