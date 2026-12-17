from typing import Any

from fastapi import Depends, HTTPException, status  # pyright: ignore[reportMissingImports]
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer  # pyright: ignore[reportMissingImports]
from firebase_admin import auth  # pyright: ignore[reportMissingImports]

from app.config import Settings, get_settings
from app.firebase import ensure_firebase

bearer_scheme = HTTPBearer(auto_error=False)


def verify_token(token: str) -> dict[str, Any]:
    ensure_firebase()
    return auth.verify_id_token(token)


def require_admin(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    settings: Settings = Depends(get_settings),
) -> dict[str, Any]:
    if credentials is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Sign in required")
    try:
        claims = verify_token(credentials.credentials)
    except Exception as error:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid or expired token") from error
    email = str(claims.get("email", "")).lower()
    allowed_emails = {
        item.strip().lower()
        for item in (settings.admin_emails or settings.admin_email).split(",")
        if item.strip()
    }

    print(
        "ADMIN CHECK:",
        {
            "token_email_present": bool(email),
            "email_allowed": email in allowed_emails,
            "allowed_email_count": len(allowed_emails),
        },
    )

    if email not in allowed_emails:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "This account is not the editor")
    return claims
