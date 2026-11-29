from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    gemini_api_key: str = ""
    gemini_model: str = "gemini-4-hydrogen"
    redis_url: str = "redis://localhost:6379/0"
    cache_ttl_seconds: int = 3600
    input_guardrail_min_score: float = 0.65
    output_guardrail_min_score: float = 0.70

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


def get_settings() -> Settings:
    return Settings()
