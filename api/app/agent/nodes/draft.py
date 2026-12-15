import json
import re

from app.agent.llm import complete
from app.agent.progress import report_progress
from app.agent.state import AgentState, Document, Draft

SYSTEM_PROMPT = (
    "You are a staff technology reporter at MATSA News. You write only from the numbered "
    "sources you are given. Never add facts, numbers, names or quotes that are not in them. "
    "If the sources disagree or are thin, say so plainly. Cite sources inline as [1], [2]. "
    "Reply with a single JSON object and nothing else."
)

OUTPUT_RULES = (
    'Return JSON with keys: "title" (a sharp headline), "summary" (one or two sentences), '
    '"body" (markdown, 400 to 700 words, use ## subheadings, never a # heading), '
    '"tags" (2 to 5 short topic tags).'
)


class DraftError(Exception):
    pass


def format_sources(documents: list[Document]) -> str:
    return "\n\n".join(
        f"[{number}] {doc.title}\n{doc.url}\n{doc.content[:1500]}"
        for number, doc in enumerate(documents, start=1)
    )


def build_prompt(state: AgentState) -> str:
    angle = state.get("angle") or "none given"
    return (
        f"Topic: {state['topic']}\nCategory: {state['category']}\nEditor's angle: {angle}\n\n"
        f"SOURCES\n{format_sources(state['documents'])}\n\n{OUTPUT_RULES}"
    )


def parse_draft(raw: str) -> Draft:
    cleaned = raw.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*```$", "", cleaned)

    start = cleaned.find("{")
    end = cleaned.rfind("}")

    if start == -1 or end == -1 or end <= start:
        raise DraftError("The model did not return a valid JSON object")

    json_text = cleaned[start : end + 1]

    # Escape raw control characters inside JSON strings.
    result = []
    in_string = False
    escaped = False

    for char in json_text:
        if in_string:
            if escaped:
                result.append(char)
                escaped = False
            elif char == "\\":
                result.append(char)
                escaped = True
            elif char == '"':
                result.append(char)
                in_string = False
            elif ord(char) < 32:
                replacements = {
                    "\n": "\\n",
                    "\r": "\\r",
                    "\t": "\\t",
                }
                result.append(replacements.get(char, f"\\u{ord(char):04x}"))
            else:
                result.append(char)
        else:
            result.append(char)
            if char == '"':
                in_string = True

    json_text = "".join(result)

    try:
        data = json.loads(json_text)
        draft = Draft(**data)
    except (json.JSONDecodeError, ValueError, TypeError) as error:
        raise DraftError(f"The model returned an unusable draft: {error}") from error

    draft.tags = draft.tags[:5]
    return draft


def check_citations(body: str, source_count: int) -> None:
    cited = {int(number) for number in re.findall(r"\[(\d+)\]", body)}
    if not cited:
        raise DraftError("The draft cites no sources, so it is not grounded")
    if max(cited) > source_count:
        raise DraftError("The draft cites a source that does not exist")


def draft(state: AgentState) -> dict:
    report_progress(state.get("run_id"), "drafting", "Writing the article from the sources")
    result = parse_draft(complete(SYSTEM_PROMPT, build_prompt(state)))
    check_citations(result.body, len(state["documents"]))
    return {"draft": result}
