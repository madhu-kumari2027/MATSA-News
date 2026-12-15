import firebase_admin  # pyright: ignore[reportMissingImports]
from firebase_admin import credentials  # pyright: ignore[reportMissingImports]

from app.config import get_settings


def ensure_firebase() -> None:
    if firebase_admin._apps:
        return

    settings = get_settings()
    key_file = settings.firebase_service_account_file

    if key_file:
        firebase_admin.initialize_app(credentials.Certificate(key_file))
    else:
        firebase_admin.initialize_app()
