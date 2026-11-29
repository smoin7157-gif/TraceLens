import pytest
from httpx import ASGITransport, AsyncClient

from tracelens import __version__
from tracelens.main import app


@pytest.mark.asyncio
async def test_dashboard_meta() -> None:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/dashboard/meta")
    assert response.status_code == 200
    body = response.json()
    assert body["version"] == __version__