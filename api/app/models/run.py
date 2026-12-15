from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, field_validator  # pyright: ignore[reportMissingImports]

from app.models.article import CATEGORIES

RunState = Literal["queued", "researching", "drafting", "publishing", "done", "failed", "deleted"]


class RunRequest(BaseModel):
    topic: str = Field(min_length=3, max_length=200)
    category: str
    angle: str = Field(default="", max_length=1000)

    @field_validator("category")
    @classmethod
    def category_must_exist(cls, value: str) -> str:
        if value not in CATEGORIES:
            raise ValueError(f"category must be one of {', '.join(CATEGORIES)}")
        return value


class RunCreated(BaseModel):
    run_id: str


class Run(BaseModel):
    run_id: str
    topic: str
    category: str
    angle: str
    status: RunState
    step: str | None = None
    article_slug: str | None = None
    error: str | None = None
    created_at: datetime
