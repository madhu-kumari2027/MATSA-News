from typing import TypedDict

try:
    pydantic = __import__("pydantic")
    BaseModel = pydantic.BaseModel
    Field = pydantic.Field
except ImportError:
    from dataclasses import dataclass, field

    class BaseModel:
        def __init_subclass__(cls):
            super().__init_subclass__()
            dataclass(cls)

        def model_dump(self) -> dict:
            from dataclasses import asdict

            return asdict(self)

    def Field(*, default_factory=None, **kwargs):
        return field(default_factory=default_factory)


class Document(BaseModel):
    title: str
    url: str
    content: str


class Draft(BaseModel):
    title: str
    summary: str
    body: str
    tags: list[str] = Field(default_factory=list)


class AgentState(TypedDict, total=False):
    run_id: str
    topic: str
    category: str
    angle: str
    documents: list[Document]
    image_url: str
    draft: Draft
    article_slug: str
