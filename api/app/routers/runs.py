from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException  # type: ignore[import-not-found]

from app.auth.admin import require_admin
from app.models.run import Run, RunCreated, RunRequest
from app.services import run_service

router = APIRouter(prefix="/agent/runs", tags=["agent"], dependencies=[Depends(require_admin)])


@router.post("", response_model=RunCreated, status_code=202)
def start_run(request: RunRequest, background: BackgroundTasks) -> RunCreated:
    run_id = run_service.create_run(request)
    background.add_task(run_service.execute_run, run_id, request)
    return RunCreated(run_id=run_id)


@router.get("", response_model=list[Run])
def list_runs() -> list[Run]:
    return run_service.list_runs()


@router.get("/{run_id}", response_model=Run)
def get_run(run_id: str) -> Run:
    run = run_service.get_run(run_id)
    if run is None:
        raise HTTPException(404, "Run not found")
    return run
