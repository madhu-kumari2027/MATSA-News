from app.models.article import Article
from app.repositories import article_repository, run_repository


def list_articles() -> list[Article]:
    return article_repository.list_newest_first()


def get_article(slug: str) -> Article | None:
    return article_repository.find_by_slug(slug)


def publish_article(article: Article) -> None:
    article_repository.save(article)


def delete_article(article_id: str, article_slug: str) -> None:
    article_repository.delete(article_id)
    run_repository.mark_article_deleted(article_slug)
