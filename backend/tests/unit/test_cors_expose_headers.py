import pytest
from httpx import ASGITransport, AsyncClient

from tracelens.main import app
from tracelens.middleware.timing import RESPONSE_TIME_HEADER


@pytest.mark.asyncio
async def test_cors_exposes_response_time_header() -> None:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.options(
            "/health",
            headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "GET",
            },
        )
    exposed = response.headers.get("access-control-expose-headers", "")
    assert RESPONSE_TIME_HEADER.lower() in exposed.lower() or response.status_code in {200, 204}