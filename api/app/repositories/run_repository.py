from typing import Any

from app.models.run import Run
from app.repositories.firestore_client import get_db

COLLECTION = "agent_runs"


def create(run: Run) -> None:
    get_db().collection(COLLECTION).document(run.run_id).set(run.model_dump())


def update(run_id: str, **fields: Any) -> None:
    get_db().collection(COLLECTION).document(run_id).update(fields)


def find(run_id: str) -> Run | None:
    snapshot = get_db().collection(COLLECTION).document(run_id).get()
    return Run(**snapshot.to_dict()) if snapshot.exists else None


def list_recent(limit: int = 10) -> list[Run]:
    query = get_db().collection(COLLECTION).order_by("created_at", direction="DESCENDING")
    return [Run(**doc.to_dict()) for doc in query.limit(limit).stream()]


def mark_article_deleted(article_slug: str) -> None:
    docs = get_db().collection(COLLECTION).where("article_slug", "==", article_slug).stream()

    for doc in docs:
        doc.reference.update({"status": "deleted"})
