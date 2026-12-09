# API Contract

## GET /api/articles
Returns a list of published articles:
```json
[
  {
    "id": "1",
    "slug": "openai-new-ai-model",
    "title": "OpenAI Launches Next-Gen Reasoning Model",
    "summary": "Short summary here...",
    "content": "Full article text...",
    "category": "Artificial Intelligence",
    "published_at": "2026-12-07"
  }
]
```

## POST /api/generate
Request body from Admin Panel:
```json
{
  "topic": "Future of AI"
}
