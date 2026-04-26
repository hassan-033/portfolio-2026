from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # Fallback default assumes a local MySQL for testing, but can be overridden by env vars
    database_url: str = "mysql+pymysql://root@host.docker.internal:3306/fleet_db"

    class Config:
        env_file = ".env"

settings = Settings()
