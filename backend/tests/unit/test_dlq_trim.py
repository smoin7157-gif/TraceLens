import pytest
from httpx import ASGITransport, AsyncClient

from tracelens.config import get_settings
from tracelens.main import app


@pytest.mark.asyncio
async def test_admin_dlq_trim_requires_auth(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("ADMIN_API_TOKEN", "admin-test")
    get_settings.cache_clear()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        denied = await client.delete("/admin/observe/trace-dlq", params={"count": 1})
        allowed = await client.delete(
            "/admin/observe/trace-dlq",
            params={"count": 1},
            headers={"X-Admin-Token": "admin-test"},
        )
    get_settings.cache_clear()
    assert denied.status_code == 403
    assert allowed.status_code == 200