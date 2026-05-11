import os
from dataclasses import dataclass

from dotenv import find_dotenv, load_dotenv


load_dotenv(find_dotenv())


@dataclass(frozen=True)
class ServerSettings:
    host: str = os.getenv("SERVER_HOST", "")
    port: int = int(os.getenv("SERVER_PORT", "8000"))
    cors_origin: str = os.getenv("CORS_ORIGIN", "*")


@dataclass(frozen=True)
class LLMSettings:
    provider: str = os.getenv("LLM_PROVIDER", "google")
    model: str = os.getenv("LLM_MODEL", "gemini-1.5-flash")
    temperature: float = float(os.getenv("LLM_TEMPERATURE", "0.7"))


server_settings = ServerSettings()
llm_settings = LLMSettings()
