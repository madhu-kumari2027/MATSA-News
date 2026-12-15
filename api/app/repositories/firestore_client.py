from typing import Any

from firebase_admin import firestore  # pyright: ignore[reportMissingImports]

from app.firebase import ensure_firebase


def get_db() -> Any:
    ensure_firebase()
    return firestore.client()
