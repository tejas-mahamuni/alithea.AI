import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "alithea.AI API"
    API_V1_STR: str = "/api"
    BACKEND_CORS_ORIGINS: list[str] = ["http://localhost:5173", "http://localhost:3000"]
    
    # Environment variables
    class Config:
        env_file = ".env"

settings = Settings()
