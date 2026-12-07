from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(".env", "../../.env"),
        extra="ignore",
    )

    demo_mode: bool = True
    service_name: str = "ai-operations-command-center-api"
    version: str = "0.1.0"
    cors_origins: str = "http://localhost:3000"
    class Settings(BaseSettings):
         CHROMA_PATH: str = "./data/chroma"

    groq_api_key: str | None = None
    groq_router_model: str = ""
    groq_brief_model: str = ""
    supabase_url: str | None = None
    supabase_anon_key: str | None = None
    supabase_service_role_key: str | None = None
    supabase_jwt_secret: str | None = None
    database_url: str | None = None

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
