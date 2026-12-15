import json

import pytest  # pyright: ignore[reportMissingImports]

from app.agent.nodes import draft as draft_node
from app.agent.nodes import publish as publish_node
from app.agent.nodes import research as research_node
from app.agent.search import SearchResult
from app.agent.state import Document, Draft


def make_documents(count: int) -> list[Document]:
    return [
        Document(title=f"Source {n}", url=f"https://example.com/{n}", content=f"Facts {n}")
        for n in range(1, count + 1)
    ]


def test_research_returns_documents_and_image(monkeypatch):
    result = SearchResult(make_documents(4), "https://example.com/pic.jpg")
    monkeypatch.setattr(research_node, "search_web", lambda query: result)

    update = research_node.research({"topic": "Chips", "angle": "export rules"})

    assert len(update["documents"]) == 4
    assert update["image_url"] == "https://example.com/pic.jpg"


def test_research_fails_with_fewer_than_three_sources(monkeypatch):
    thin_result = SearchResult(make_documents(2), "")
    monkeypatch.setattr(research_node, "search_web", lambda query: thin_result)

    with pytest.raises(research_node.ResearchError):
        research_node.research({"topic": "Chips"})


def test_draft_parses_the_fake_model_response(monkeypatch):
    fake_reply = "Here you go:\n" + json.dumps(
        {
            "title": "Chips get cheaper",
            "summary": "Prices fell.",
            "body": "## Prices\nThey fell [1].",
            "tags": ["chips", "hardware", "a", "b", "c", "d"],
        }
    )
    monkeypatch.setattr(draft_node, "complete", lambda system, prompt: fake_reply)
    state = {
        "topic": "Chips",
        "category": "Hardware",
        "angle": "",
        "documents": make_documents(3),
    }

    result = draft_node.draft(state)["draft"]

    assert result.title == "Chips get cheaper"
    assert len(result.tags) == 5


def test_draft_rejects_an_uncited_body(monkeypatch):
    reply = json.dumps({"title": "T", "summary": "S", "body": "No citations here.", "tags": []})
    monkeypatch.setattr(draft_node, "complete", lambda system, prompt: reply)
    state = {"topic": "x", "category": "A.I.", "documents": make_documents(3)}

    with pytest.raises(draft_node.DraftError):
        draft_node.draft(state)


def test_draft_rejects_a_citation_to_a_missing_source():
    with pytest.raises(draft_node.DraftError):
        draft_node.check_citations("Claim [5].", source_count=3)


def test_draft_prompt_contains_every_source():
    state = {"topic": "Chips", "category": "Hardware", "documents": make_documents(3)}

    prompt = draft_node.build_prompt(state)

    assert all(f"https://example.com/{n}" in prompt for n in (1, 2, 3))


def test_draft_rejects_a_reply_without_json(monkeypatch):
    monkeypatch.setattr(draft_node, "complete", lambda system, prompt: "Sorry, I cannot.")
    state = {"topic": "x", "category": "A.I.", "documents": make_documents(3)}

    with pytest.raises(draft_node.DraftError):
        draft_node.draft(state)


def test_publish_saves_an_ai_labelled_article_with_sources(monkeypatch):
    saved = []
    monkeypatch.setattr(publish_node.article_service, "publish_article", saved.append)
    state = {
        "category": "Security",
        "documents": make_documents(3),
        "image_url": "",
        "draft": Draft(title="A Big Breach!", summary="s", body="word " * 440, tags=["x"]),
    }

    update = publish_node.publish(state)

    article = saved[0]
    assert update["article_slug"] == article.slug
    assert article.slug.startswith("a-big-breach-")
    assert article.ai_generated is True
    assert article.reading_minutes == 2
    assert [source.url for source in article.sources] == [d.url for d in state["documents"]]
