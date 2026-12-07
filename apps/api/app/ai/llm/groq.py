from functools import lru_cache

from langchain_groq import ChatGroq

from app.core.config import get_settings


@lru_cache
def get_groq_client() -> ChatGroq:
    settings = get_settings()

    if not settings.groq_api_key:
        raise ValueError("GROQ_API_KEY is missing")

    return ChatGroq(
        api_key=settings.groq_api_key,
        model=settings.groq_router_model,
        temperature=0,
    )