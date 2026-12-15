from app.models.article import Article
from app.repositories.firestore_client import get_db

COLLECTION = "articles"


def list_newest_first(limit: int = 60) -> list[Article]:
    query = get_db().collection(COLLECTION).order_by("published_at", direction="DESCENDING")
    return [Article(**doc.to_dict()) for doc in query.limit(limit).stream()]


def find_by_slug(slug: str) -> Article | None:
    query = get_db().collection(COLLECTION).where("slug", "==", slug).limit(1)
    for doc in query.stream():
        return Article(**doc.to_dict())
    return None


def save(article: Article) -> None:
    get_db().collection(COLLECTION).document(article.id).set(article.model_dump())


def delete(article_id: str) -> None:
    get_db().collection(COLLECTION).document(article_id).delete()
