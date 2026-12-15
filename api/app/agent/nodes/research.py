from app.agent.progress import report_progress
from app.agent.search import search_web
from app.agent.state import AgentState

MIN_SOURCES = 3


class ResearchError(Exception):
    pass


def research(state: AgentState) -> dict:
    report_progress(state.get("run_id"), "researching", "Searching the web for sources")
    query = f"{state['topic']} {state.get('angle', '')}".strip()
    result = search_web(query)
    documents = [doc for doc in result.documents if doc.content.strip()]
    if len(documents) < MIN_SOURCES:
        raise ResearchError(
            f"Found only {len(documents)} usable sources, at least {MIN_SOURCES} are needed"
        )
    return {"documents": documents, "image_url": result.image_url}
