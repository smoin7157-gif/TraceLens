import uuid
from decimal import Decimal

import pytest
from httpx import ASGITransport, AsyncClient

from tracelens.db.models.request_log import RequestLog
from tracelens.db.models.tenant import Tenant
from tracelens.main import app


@pytest.mark.integration
@pytest.mark.asyncio
async def test_dashboard_cost_by_model(db_session) -> None:
    tenant_id = uuid.uuid4()
    db_session.add(Tenant(id=tenant_id, name="M", slug=f"m-{tenant_id.hex[:6]}"))
    await db_session.flush()
    db_session.add(
        RequestLog(
            tenant_id=tenant_id,
            request_id="a",
            model="mock-a",
            status="completed",
            cache_status="miss",
            cost_actual=Decimal("0.05"),
            cost_without_optimization=Decimal("0.05"),
        )
    )
    db_session.add(
        RequestLog(
            tenant_id=tenant_id,
            request_id="b",
            model="mock-b",
            status="completed",
            cache_status="miss",
            cost_actual=Decimal("0.01"),
            cost_without_optimization=Decimal("0.01"),
        )
    )
    await db_session.flush()

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/dashboard/cost/by-model", params={"tenant_id": str(tenant_id)})
    assert response.status_code == 200
    data = response.json()["data"]
    assert data[0]["model"] == "mock-a"