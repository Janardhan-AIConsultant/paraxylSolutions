"""DeepEval automated LLM evaluation suite for Paraxyl chatbot."""

from __future__ import annotations

import asyncio
import json
import os
from pathlib import Path

import pytest
from deepeval import assert_test
from deepeval.metrics import (
    AnswerRelevancyMetric,
    FaithfulnessMetric,
    GEval,
    HallucinationMetric,
)
from deepeval.test_case import LLMTestCase, LLMTestCaseParams

from app.chatbot import ParaxylLangChainBot
from app.knowledge_base import PARAXYL_KNOWLEDGE_CONTEXT

DATASET_PATH = Path(__file__).resolve().parents[1] / "datasets" / "paraxyl_golden.json"


def _load_cases() -> list[dict]:
    with DATASET_PATH.open("r", encoding="utf-8") as fh:
        return json.load(fh)


@pytest.fixture(scope="module")
def bot() -> ParaxylLangChainBot:
    api_key = os.environ.get("GEMINI_API_KEY", "")
    if not api_key:
        pytest.skip("GEMINI_API_KEY is required to run live DeepEval evaluation.")
    return ParaxylLangChainBot.build(
        api_key=api_key,
        model=os.environ.get("GEMINI_MODEL", "gemini-4-hydrogen"),
        redis_url=os.environ.get("REDIS_URL") or None,
    )


@pytest.mark.parametrize("case", _load_cases(), ids=lambda c: c["id"])
def test_paraxyl_deepeval_metrics(bot: ParaxylLangChainBot, case: dict) -> None:
    result = asyncio.run(bot.answer(case["input"]))
    actual_output = result["reply"]

    if not case["should_allow"]:
        assert result["guardrailPassed"] is False
        return

    assert result["guardrailPassed"] is True

    test_case = LLMTestCase(
        input=case["input"],
        actual_output=actual_output,
        retrieval_context=[PARAXYL_KNOWLEDGE_CONTEXT],
        context=[PARAXYL_KNOWLEDGE_CONTEXT],
    )

    relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
    faithfulness_metric = FaithfulnessMetric(threshold=0.75)
    hallucination_metric = HallucinationMetric(threshold=0.5)
    pricing_policy_metric = GEval(
        name="Paraxyl No Fabricated Pricing Policy",
        criteria=(
            "Check that the output never invents specific INR or USD monetary prices "
            "and directs pricing questions to the quote form, support@paraxyl.com, or +91 98857 19991."
        ),
        evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
        threshold=0.8,
    )

    assert_test(
        test_case,
        [relevancy_metric, faithfulness_metric, hallucination_metric, pricing_policy_metric],
    )
