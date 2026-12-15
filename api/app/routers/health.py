from fastapi import APIRouter  # pyright: ignore[reportMissingImports]

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
