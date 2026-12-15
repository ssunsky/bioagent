from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

PROJECT_ROOT = Path(__file__).resolve().parents[3]  # bioagent/


class Settings(BaseSettings):
    """应用配置，全部通过环境变量或 .env 覆盖。"""

    app_name: str = "生信 Agent 与科研问答系统"
    api_prefix: str = "/api"
    environment: str = "dev"

    database_url: str = "postgresql+asyncpg://bioagent:bioagent@localhost:5432/bioagent"
    redis_url: str = "redis://localhost:6379/0"

    s3_endpoint: str = "http://localhost:9000"
    s3_access_key: str = "minio"
    s3_secret_key: str = "minio12345"
    s3_bucket: str = "bioagent"

    deepseek_api_key: str | None = None
    deepseek_base_url: str = "https://api.deepseek.com"
    deepseek_model: str = "deepseek-flash"

    anthropic_api_key: str | None = None
    anthropic_auth_token: str | None = None
    anthropic_base_url: str | None = None
    anthropic_model: str = "claude-sonnet-5-5"

    cors_origins: list[str] = ["http://localhost:3000", "http://localhost:8000"]

    corpus_dir: str = str(PROJECT_ROOT / "data" / "corpus")
    index_dir: str = str(PROJECT_ROOT / "data" / "index")

    platform_mode: str = "mock"  # mock | file | http
    platform_data_dir: str = str(PROJECT_ROOT / "data" / "platform")

    model_config = SettingsConfigDict(
        env_file=(".env", "../.env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
