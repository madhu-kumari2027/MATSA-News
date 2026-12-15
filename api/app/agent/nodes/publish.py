import re
import uuid
from datetime import UTC, datetime

from app.agent.progress import report_progress
from app.agent.state import AgentState
from app.models.article import Article, Source
from app.services import article_service

AUTHOR = "MATSA AI Desk"
WORDS_PER_MINUTE = 220


def slugify(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:70]


def reading_minutes(body: str) -> int:
    return max(1, round(len(body.split()) / WORDS_PER_MINUTE))


def build_article(state: AgentState) -> Article:
    draft = state["draft"]
    article_id = uuid.uuid4().hex
    return Article(
        id=article_id,
        slug=f"{slugify(draft.title)}-{article_id[:6]}",
        title=draft.title,
        summary=draft.summary,
        body=draft.body,
        category=state["category"],
        tags=draft.tags,
        author=AUTHOR,
        ai_generated=True,
        image_url=state.get("image_url", ""),
        reading_minutes=reading_minutes(draft.body),
        published_at=datetime.now(UTC),
        sources=[Source(title=doc.title, url=doc.url) for doc in state["documents"]],
    )


def publish(state: AgentState) -> dict:
    report_progress(state.get("run_id"), "publishing", "Publishing to the site")
    article = build_article(state)
    article_service.publish_article(article)
    return {"article_slug": article.slug}
