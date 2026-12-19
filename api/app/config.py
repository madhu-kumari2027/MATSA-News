from functools import lru_cache

try:
    from pydantic_settings import BaseSettings, SettingsConfigDict  # pyright: ignore[reportMissingImports]

    PYDANTIC_V2_SETTINGS = True
except ImportError:
    try:
        from pydantic import BaseSettings  # pyright: ignore[reportMissingImports]
    except ImportError:
        from pydantic.v1 import BaseSettings  # pyright: ignore[reportMissingImports]

    try:
        from pydantic import ConfigDict as SettingsConfigDict  # pyright: ignore[reportMissingImports]

        PYDANTIC_V2_SETTINGS = True
    except ImportError:
        SettingsConfigDict = dict
        PYDANTIC_V2_SETTINGS = False


class Settings(BaseSettings):
    if PYDANTIC_V2_SETTINGS:
        model_config = SettingsConfigDict(
            env_file=".env",
            extra="ignore",
        )
    else:

        class Config:
            env_file = ".env"
            extra = "ignore"

    firebase_service_account_json: str = ""
    firebase_service_account_file: str = ""
    admin_email: str = ""
    admin_emails: str = ""
    allowed_origins: str = "http://localhost:3000"
    openrouter_api_key: str = ""
    openrouter_model: str = "meta-llama/llama-3.3-70b-instruct:free"
    tavily_api_key: str = ""

    @property
    def origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    print(
        "OPENROUTER_API_KEY loaded:",
        bool(settings.openrouter_api_key),
        "Length:",
        len(settings.openrouter_api_key),
    )
    return settings