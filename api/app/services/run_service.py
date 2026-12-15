import logging
import uuid
from datetime import UTC, datetime

from app.agent.graph import build_graph
from app.models.run import Run, RunRequest
from app.repositories import run_repository

logger = logging.getLogger(__name__)


def create_run(request: RunRequest) -> str:
    run = Run(
        run_id=uuid.uuid4().hex,
        topic=request.topic,
        category=request.category,
        angle=request.angle,
        status="queued",
        step="Waiting to start",
        created_at=datetime.now(UTC),
    )
    run_repository.create(run)
    return run.run_id


def execute_run(run_id: str, request: RunRequest) -> None:
    try:
        final_state = build_graph().invoke(
            {
                "run_id": run_id,
                "topic": request.topic,
                "category": request.category,
                "angle": request.angle,
            }
        )
        run_repository.update(
            run_id, status="done", step="Published", article_slug=final_state["article_slug"]
        )
    except Exception as error:
        logger.exception("Agent run %s failed", run_id)
        run_repository.update(run_id, status="failed", step="Stopped", error=str(error)[:500])


def get_run(run_id: str) -> Run | None:
    return run_repository.find(run_id)


def list_runs() -> list[Run]:
    return run_repository.list_recent()
