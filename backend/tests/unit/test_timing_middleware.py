import pytest
from httpx import ASGITransport, AsyncClient

from tracelens.main import app
from tracelens.middleware.timing import RESPONSE_TIME_HEADER


@pytest.mark.asyncio
async def test_timing_header_on_health() -> None:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/health")
    assert response.status_code == 200
    assert RESPONSE_TIME_HEADER in response.headers
    assert response.headers[RESPONSE_TIME_HEADER].endswith("ms")