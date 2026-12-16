
import json
from importlib import import_module

from app.config import get_settings


def ensure_firebase() -> None:
    try:
        firebase_admin = import_module("firebase_admin")
        credentials = import_module("firebase_admin.credentials")
    except ModuleNotFoundError as exc:
        if exc.name in {"firebase_admin", "firebase_admin.credentials"}:
            raise RuntimeError(
                "Firebase Admin SDK is not installed. Install the "
                "firebase-admin package."
            ) from exc
        raise

    if firebase_admin._apps:
        return

    settings = get_settings()

    service_account_json = settings.firebase_service_account_json
    key_file = settings.firebase_service_account_file

    if service_account_json:
        service_account_info = json.loads(service_account_json)
        firebase_admin.initialize_app(
            credentials.Certificate(service_account_info)
        )
    elif key_file:
        firebase_admin.initialize_app(
            credentials.Certificate(key_file)
        )
    else:
        raise RuntimeError(
            "Firebase credentials are missing. Configure "
            "FIREBASE_SERVICE_ACCOUNT_JSON or "
            "FIREBASE_SERVICE_ACCOUNT_FILE."
        )
