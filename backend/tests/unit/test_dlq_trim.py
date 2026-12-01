from unittest.mock import patch

import pytest
from fakeredis.aioredis import FakeRedis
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
    get_settings.cache_clear()
    assert denied.status_code == 403


@pytest.mark.asyncio
async def test_admin_dlq_trim_with_fake_redis(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("ADMIN_API_TOKEN", "admin-test")
    get_settings.cache_clear()
    fake = FakeRedis()
    await fake.lpush("tl:trace:queue:dlq", b'{"x":1}')

    with patch("tracelens.api.admin_dlq.RedisClient.connection", return_value=fake):
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.delete(
                "/admin/observe/trace-dlq",
                params={"count": 1},
                headers={"X-Admin-Token": "admin-test"},
            )
    get_settings.cache_clear()
    assert response.status_code == 200
    assert response.json()["removed"] == 1