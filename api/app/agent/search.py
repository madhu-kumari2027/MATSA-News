try:
    import importlib

    httpx = importlib.import_module("httpx")
except ImportError:  # Fallback for environments where optional httpx dependency is unavailable
    import json
    import urllib.error
    import urllib.request

    class _HttpxResponse:
        def __init__(self, response) -> None:
            self.status_code = response.status
            self._body = response.read()

        def raise_for_status(self) -> None:
            if not 200 <= self.status_code < 300:
                raise urllib.error.HTTPError(
                    "", self.status_code, "HTTP request failed", None, None
                )

        def json(self):
            return json.loads(self._body.decode("utf-8"))

    class _Httpx:
        @staticmethod
        def post(url, *, headers, json, timeout):
            request = urllib.request.Request(
                url,
                data=__import__("json").dumps(json).encode("utf-8"),
                headers=headers | {"Content-Type": "application/json"},
                method="POST",
            )
            return _HttpxResponse(urllib.request.urlopen(request, timeout=timeout))

    httpx = _Httpx()

from app.agent.state import Document
from app.config import get_settings

TAVILY_URL = "https://api.tavily.com/search"


class SearchResult:
    def __init__(self, documents: list[Document], image_url: str) -> None:
        self.documents = documents
        self.image_url = image_url


def search_web(query: str, max_results: int = 6) -> SearchResult:
    response = httpx.post(
        TAVILY_URL,
        headers={"Authorization": f"Bearer {get_settings().tavily_api_key}"},
        json={
            "query": query,
            "topic": "news",
            "search_depth": "basic",
            "max_results": max_results,
            "include_images": True,
        },
        timeout=40,
    )
    response.raise_for_status()
    data = response.json()
    documents = [
        Document(title=item["title"], url=item["url"], content=item.get("content", ""))
        for item in data.get("results", [])
    ]
    images = data.get("images", [])
    first_image = images[0] if images else ""
    image_url = first_image.get("url", "") if isinstance(first_image, dict) else first_image
    return SearchResult(documents, image_url)
