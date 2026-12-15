import pytest  # type: ignore[import-not-found]
from fastapi.testclient import TestClient  # type: ignore[import-not-found]

from app.auth import admin
from app.config import Settings, get_settings
from app.main import app


@pytest.fixture
def client():
    app.dependency_overrides[get_settings] = lambda: Settings(admin_email="editor@matsa.news")
    yield TestClient(app)
    app.dependency_overrides.clear()


def test_missing_token_is_rejected(client):
    assert client.get("/agent/runs").status_code == 401


def test_bad_token_is_rejected(client, monkeypatch):
    def reject(token):
        raise ValueError("bad token")

    monkeypatch.setattr(admin, "verify_token", reject)

    response = client.get("/agent/runs", headers={"Authorization": "Bearer nonsense"})

    assert response.status_code == 401


def test_valid_token_from_another_user_is_forbidden(client, monkeypatch):
    monkeypatch.setattr(admin, "verify_token", lambda token: {"email": "someone@else.com"})

    response = client.get("/agent/runs", headers={"Authorization": "Bearer valid"})

    assert response.status_code == 403
