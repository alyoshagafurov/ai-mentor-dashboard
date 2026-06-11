"""Application configuration via environment variables.

Settings are loaded once and cached. A sensible SQLite default keeps the
project runnable with zero external services, while production deployments
override ``DATABASE_URL`` with a PostgreSQL DSN.
"""

from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    # --- App ---
    APP_NAME: str = "AI Mentor API"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    API_V1_PREFIX: str = "/api/v1"

    # --- Security ---
    SECRET_KEY: str = "change-me-in-production-please-use-a-long-random-string"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    # --- Database ---
    # Default: local SQLite (async). Override for PostgreSQL, e.g.
    #   postgresql+asyncpg://user:pass@localhost:5432/ai_mentor
    DATABASE_URL: str = "sqlite+aiosqlite:///./ai_mentor.db"

    # --- CORS ---
    CORS_ORIGINS: list[str] = Field(
        default=["http://localhost:3000", "http://127.0.0.1:3000"]
    )

    # --- Cache (optional) ---
    REDIS_URL: str | None = None

    # --- AI provider (optional; falls back to a built-in mock mentor) ---
    OPENAI_API_KEY: str | None = None

    @property
    def is_sqlite(self) -> bool:
        return self.DATABASE_URL.startswith("sqlite")


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
