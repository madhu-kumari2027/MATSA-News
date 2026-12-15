from app.repositories import run_repository


def report_progress(run_id: str | None, status: str, step: str) -> None:
    if run_id:
        run_repository.update(run_id, status=status, step=step)
