from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

mock_articles = [
    {
        "id": "1",
        "slug": "openai-new-ai-model",
        "title": "OpenAI Launches Next-Gen Reasoning Model",
        "summary": "The new model demonstrates major leaps in coding and complex problem solving.",
        "content": "In a major announcement today, OpenAI unveiled its latest AI model designed for deep reasoning.",
        "category": "Artificial Intelligence",
        "published_at": "2026-12-07"
    },
    {
        "id": "2",
        "slug": "quantum-computing-breakthrough",
        "title": "Quantum Chip Solves Complex Problem in Seconds",
        "summary": "Researchers achieve error-correction milestone with new 100-qubit processor.",
        "content": "Scientists have successfully demonstrated a fault-tolerant quantum processor.",
        "category": "Hardware",
        "published_at": "2026-12-06"
    }
]

class ArticleRequest(BaseModel):
    topic: str

@app.get("/api/articles")
def get_articles():
    return mock_articles

@app.post("/api/generate")
def generate_article(req: ArticleRequest):
    new_article = {
        "id": str(len(mock_articles) + 1),
        "slug": req.topic.lower().replace(" ", "-"),
        "title": f"Breaking: {req.topic}",
        "summary": f"AI generated summary for {req.topic}.",
        "content": f"Full mock article content about {req.topic}.",
        "category": "Tech",
        "published_at": "2026-12-09"
    }
    mock_articles.insert(0, new_article)
    return {"message": "Article generated", "article": new_article}