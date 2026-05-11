import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq
from langchain_openai import ChatOpenAI

from ai.core.config import llm_settings


def resolve_model(model_name: str | None = None) -> tuple[str, str]:
    model_name = model_name or llm_settings.model
    if not model_name:
        return "openai", "gpt-4o-mini"

    normalized = model_name.lower()
    
    if "deepseek" in normalized or "nvidia" in normalized or "meta" in normalized or "mistral" in normalized or "nemotron" in normalized or "microsoft" in normalized:
        return "nvidia", model_name

    if "gemini" in normalized:
        return "google", model_name
        
    if "llama" in normalized or "groq" in normalized:
        model = "llama-3.3-70b-versatile" if "compound" in normalized else model_name
        return "groq", model

    return "openai", model_name


def get_llm(model_name: str | None = None):
    provider, model = resolve_model(model_name)

    if provider == "openai":
        return ChatOpenAI(model=model, temperature=llm_settings.temperature)
    
    if provider == "nvidia":
        return ChatOpenAI(
            model=model, 
            temperature=llm_settings.temperature,
            api_key=os.getenv("NVIDIA_API_KEY", ""),
            base_url="https://integrate.api.nvidia.com/v1"
        )

    if provider == "groq":
        return ChatGroq(model=model, temperature=llm_settings.temperature)
        
    return ChatGoogleGenerativeAI(model=model, temperature=llm_settings.temperature)
