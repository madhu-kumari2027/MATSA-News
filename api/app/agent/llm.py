import httpx  # type: ignore[import-not-found]

from app.config import get_settings

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"


def complete(system: str, prompt: str) -> str:
    settings = get_settings()
    response = httpx.post(
        OPENROUTER_URL,
        headers={"Authorization": f"Bearer {settings.openrouter_api_key}"},
        json={
            "model": settings.openrouter_model,
            "messages": [
                {"role": "system", "content": system},
                {"role": "user", "content": prompt},
            ],
        },
        timeout=120,
    )
    print("OpenRouter status:", response.status_code, "Response:", response.text)
    response.raise_for_status()
    print("OpenRouter response:", response.text)
    return response.json()["choices"][0]["message"]["content"]
