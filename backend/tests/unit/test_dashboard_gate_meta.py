import pytest
from httpx import ASGITransport, AsyncClient

from tracelens.config import get_settings
from tracelens.main import app


@pytest.mark.asyncio
async def test_dashboard_meta_public_without_read_token(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("DASHBOARD_READ_TOKEN", "secret-gate")
    get_settings.cache_clear()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/dashboard/meta")
    assert response.status_code == 200
    get_settings.cache_clear()