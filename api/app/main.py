from fastapi import FastAPI  # type: ignore[import-not-found]
from fastapi.middleware.cors import CORSMiddleware  # type: ignore[import-not-found]

from app.config import get_settings
from app.routers import articles, health, runs


def create_app() -> FastAPI:
    app = FastAPI(title="MATSA News API")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=get_settings().origins,
        allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
    )
    app.include_router(health.router)
    app.include_router(articles.router)
    app.include_router(runs.router)
    return app


app = create_app()
