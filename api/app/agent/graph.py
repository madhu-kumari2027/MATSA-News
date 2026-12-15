from langgraph.graph import END, START, StateGraph  # pyright: ignore[reportMissingImports]

from app.agent.nodes.draft import draft
from app.agent.nodes.publish import publish
from app.agent.nodes.research import research
from app.agent.state import AgentState


def build_graph():
    graph = StateGraph(AgentState)
    graph.add_node("research", research)
    graph.add_node("draft", draft)
    graph.add_node("publish", publish)
    graph.add_edge(START, "research")
    graph.add_edge("research", "draft")
    graph.add_edge("draft", "publish")
    graph.add_edge("publish", END)
    return graph.compile()
