from fastapi import APIRouter, Depends, HTTPException  # pyright: ignore[reportMissingImports]

from app.auth.admin import require_admin
from app.models.article import Article
from app.services import article_service

router = APIRouter(prefix="/articles", tags=["articles"])


@router.get("", response_model=list[Article])
def list_articles() -> list[Article]:
    return article_service.list_articles()


@router.get("/{slug}", response_model=Article)
def get_article(slug: str) -> Article:
    article = article_service.get_article(slug)
    if article is None:
        raise HTTPException(404, "Article not found")
    return article


@router.put("/{slug}", response_model=Article)
def update_article(
    slug: str,
    updated: Article,
    _: dict = Depends(require_admin),
) -> Article:
    existing = article_service.get_article(slug)
    if existing is None:
        raise HTTPException(404, "Article not found")

    if updated.id != existing.id:
        raise HTTPException(400, "Article ID cannot be changed")

    if updated.slug != slug:
        raise HTTPException(400, "Article slug cannot be changed")

    article_service.publish_article(updated)
    return updated


@router.delete("/{slug}")
def delete_article(
    slug: str,
    _: dict = Depends(require_admin),
) -> dict[str, str]:
    existing = article_service.get_article(slug)
    if existing is None:
        raise HTTPException(404, "Article not found")

    article_service.delete_article(existing.id, existing.slug)
    return {"message": "Article deleted successfully"}
