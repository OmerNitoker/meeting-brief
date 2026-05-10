from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    MONGODB_URL: str = "mongodb://localhost:27017/meeting_brief"
    DB_NAME: str = "meeting_brief"
    JWT_SECRET: str = "dev-secret-change-in-production"
    JWT_EXPIRATION_HOURS: int = 24
    OPENAI_API_KEY: str = ""
    ANTHROPIC_API_KEY: str = ""
    FRONTEND_URL: str = "http://localhost:5175"
    MAX_UPLOAD_SIZE_MB: int = 50
    UPLOAD_DIR: str = "uploads"

    model_config = {"env_file": ".env"}
    


settings = Settings()
