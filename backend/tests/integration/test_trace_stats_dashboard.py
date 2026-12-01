import uuid

import pytest
from httpx import ASGITransport, AsyncClient

from tracelens.db.models.tenant import Tenant
from tracelens.db.models.trace import Trace
from tracelens.main import app


@pytest.mark.integration
@pytest.mark.asyncio
async def test_dashboard_trace_stats(db_session) -> None:
    tenant_id = uuid.uuid4()
    db_session.add(Tenant(id=tenant_id, name="Tr", slug=f"tr-{tenant_id.hex[:6]}"))
    db_session.add(Trace(tenant_id=tenant_id, trace_id="t-1", environment="test", tags={}))
    await db_session.flush()

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/dashboard/traces/stats", params={"tenant_id": str(tenant_id)})
    assert response.status_code == 200
    assert response.json()["trace_count"] == 1