from datetime import datetime

try:
    from pydantic import BaseModel, Field  # pyright: ignore[reportMissingImports]
except ImportError:
    from dataclasses import dataclass, field

    class BaseModel:
        def __init_subclass__(cls, **kwargs):
            super().__init_subclass__(**kwargs)
            dataclass(cls)

        def model_dump(self):
            from dataclasses import asdict

            return asdict(self)

        def dict(self):
            return self.model_dump()

    def Field(*, default_factory=None):
        return field(default_factory=default_factory)


CATEGORIES = ("A.I.", "Software", "Hardware", "Security", "Startups")


class Source(BaseModel):
    title: str
    url: str


class Article(BaseModel):
    id: str
    slug: str
    title: str
    summary: str
    body: str
    category: str
    tags: list[str] = Field(default_factory=list)
    author: str
    ai_generated: bool
    image_url: str
    reading_minutes: int
    published_at: datetime
    sources: list[Source]
