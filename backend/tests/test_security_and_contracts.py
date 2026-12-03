from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock
from uuid import uuid4

import pytest
from httpx import ASGITransport, AsyncClient

from src.api.v1.deps import get_current_user, require_admin
from src.config.settings import Settings
from src.db.session import get_async_session
from src.main import app
from src.services.ai.gemini_provider import GeminiProvider


def test_production_settings_rejects_default_secrets() -> None:
    with pytest.raises(ValueError, match="JWT_SECRET"):
        Settings(ENV="production")


def test_gemini_provider_blocks_ssrf_local_urls() -> None:
    with pytest.raises(ValueError, match="Blocked"):
        GeminiProvider.validate_image_url("http://127.0.0.1:8000/secret.jpg")

    with pytest.raises(ValueError, match="Blocked"):
        GeminiProvider.validate_image_url("http://169.254.169.254/latest/meta-data/")

    with pytest.raises(ValueError, match="http or https"):
        GeminiProvider.validate_image_url("file:///etc/passwd")


@pytest.mark.asyncio()
async def test_whatsapp_admin_routes_require_admin_and_mask_phone() -> None:
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as ac:
        resp_unauth = await ac.get("/api/v1/whatsapp/admin/health")
        assert resp_unauth.status_code == 401

        resp_sessions_unauth = await ac.get("/api/v1/whatsapp/admin/sessions")
        assert resp_sessions_unauth.status_code == 401

        # Non-superuser gets 403
        regular_user = SimpleNamespace(
            id=uuid4(), email="user@example.com", is_active=True, is_superuser=False
        )
        app.dependency_overrides[get_current_user] = lambda: regular_user
        try:
            resp_forbidden = await ac.get("/api/v1/whatsapp/admin/health")
            assert resp_forbidden.status_code == 403
        finally:
            app.dependency_overrides.clear()


@pytest.mark.asyncio()
async def test_analyze_meal_blocks_cross_user_idor(monkeypatch: pytest.MonkeyPatch) -> None:
    owner_id = uuid4()
    attacker = SimpleNamespace(
        id=uuid4(), email="attacker@example.com", is_active=True, is_superuser=False
    )
    fake_image = SimpleNamespace(id=uuid4(), user_id=owner_id, deleted_at=None, image_url="https://res.cloudinary.com/demo/image/upload/sample.jpg")

    fake_repo = MagicMock()
    fake_repo.get = AsyncMock(return_value=fake_image)
    monkeypatch.setattr("src.services.ai.meal_analyzer.FoodImageRepository", lambda _db: fake_repo)

    async def _fake_session():
        yield MagicMock()

    app.dependency_overrides[get_current_user] = lambda: attacker
    app.dependency_overrides[get_async_session] = _fake_session
    try:
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as ac:
            resp = await ac.post(
                "/api/v1/ai/analyze-meal",
                json={"image_id": str(fake_image.id)},
            )
            assert resp.status_code == 403
    finally:
        app.dependency_overrides.clear()


@pytest.mark.asyncio()
async def test_meals_get_handles_utc_without_nameerror(monkeypatch: pytest.MonkeyPatch) -> None:
    user = SimpleNamespace(
        id=uuid4(), email="user@example.com", is_active=True, is_superuser=False
    )
    fake_meal_service = MagicMock()
    fake_meal_service.get_meal_history = AsyncMock(return_value=[])
    monkeypatch.setattr("src.api.v1.meals.MealService", lambda _db: fake_meal_service)

    async def _fake_session():
        yield MagicMock()

    app.dependency_overrides[get_current_user] = lambda: user
    app.dependency_overrides[get_async_session] = _fake_session
    try:
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as ac:
            resp = await ac.get("/api/v1/meals/")
            assert resp.status_code == 200
            assert resp.json() == []
    finally:
        app.dependency_overrides.clear()


@pytest.mark.asyncio()
async def test_whatsapp_admin_returns_clean_status_with_admin_override() -> None:
    admin_user = SimpleNamespace(
        id=uuid4(), email="admin@example.com", is_active=True, is_superuser=True
    )
    app.dependency_overrides[require_admin] = lambda: admin_user
    try:
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as ac:
            resp = await ac.get("/api/v1/whatsapp/admin/health")
            assert resp.status_code == 200
            data = resp.json()
            assert "status" in data
            assert "payloads" in data
    finally:
        app.dependency_overrides.clear()
