from __future__ import annotations

import hashlib
import json
import time
from typing import Any, Protocol


class AsyncCacheBackend(Protocol):
    async def get(self, key: str) -> str | None: ...
    async def set(self, key: str, value: str, ttl_seconds: int) -> None: ...


class InMemoryCacheBackend:
    """Thread-safe / single-process TTL fallback cache for unit tests or offline dev."""

    def __init__(self, max_entries: int = 512) -> None:
        self._store: dict[str, tuple[str, float]] = {}
        self._max_entries = max_entries

    async def get(self, key: str) -> str | None:
        entry = self._store.get(key)
        if entry is None:
            return None
        value, expires_at = entry
        if time.monotonic() > expires_at:
            self._store.pop(key, None)
            return None
        return value

    async def set(self, key: str, value: str, ttl_seconds: int) -> None:
        if len(self._store) >= self._max_entries:
            oldest_key = next(iter(self._store))
            self._store.pop(oldest_key, None)
        self._store[key] = (value, time.monotonic() + max(ttl_seconds, 1))


class RedisChatCache:
    """Redis-backed chatbot cache with deterministic SHA-256 keys and resilient fallback."""

    def __init__(
        self,
        redis_url: str | None = None,
        ttl_seconds: int = 3600,
        fallback: AsyncCacheBackend | None = None,
        redis_client: Any = None,
    ) -> None:
        self.ttl_seconds = ttl_seconds
        self._fallback = fallback or InMemoryCacheBackend()
        self._redis = redis_client

        if self._redis is None and redis_url:
            try:
                import redis.asyncio as aioredis  # type: ignore

                self._redis = aioredis.from_url(
                    redis_url,
                    encoding="utf-8",
                    decode_responses=True,
                    socket_connect_timeout=1.5,
                    socket_timeout=1.5,
                )
            except Exception:
                self._redis = None

    @staticmethod
    def build_key(message: str, history: list[dict[str, str]] | None = None) -> str:
        normalized_msg = " ".join(message.strip().lower().split())
        recent = (history or [])[-2:]
        ctx = "|".join(
            f"{turn.get('role', '')}:{' '.join(turn.get('content', '').strip().lower().split())[:160]}"
            for turn in recent
        )
        digest = hashlib.sha256(f"{normalized_msg}::{ctx}".encode("utf-8")).hexdigest()
        return f"paraxyl:chat:v1:{digest}"

    async def get_cached_response(
        self, message: str, history: list[dict[str, str]] | None = None
    ) -> dict[str, Any] | None:
        key = self.build_key(message, history)
        raw: str | None = None

        if self._redis is not None:
            try:
                raw = await self._redis.get(key)
            except Exception:
                raw = None

        if raw is None:
            raw = await self._fallback.get(key)

        if not raw:
            return None

        try:
            payload = json.loads(raw)
            if isinstance(payload, dict):
                payload["cached"] = True
                return payload
        except json.JSONDecodeError:
            return None
        return None

    async def set_cached_response(
        self,
        message: str,
        response_payload: dict[str, Any],
        history: list[dict[str, str]] | None = None,
    ) -> None:
        key = self.build_key(message, history)
        serialized = json.dumps(response_payload)
        await self._fallback.set(key, serialized, self.ttl_seconds)

        if self._redis is not None:
            try:
                await self._redis.setex(key, self.ttl_seconds, serialized)
            except Exception:
                # Fail open on cache write so chat availability is preserved
                pass
