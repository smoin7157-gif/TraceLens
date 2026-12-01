import uuid
from decimal import Decimal

import pytest

from tracelens.db.models.request_log import RequestLog
from tracelens.db.models.tenant import Tenant
from tracelens.observe.economics_agg import tenant_economics_summary


@pytest.mark.integration
@pytest.mark.asyncio
async def test_economics_summary_includes_spend(db_session) -> None:
    tenant_id = uuid.uuid4()
    db_session.add(Tenant(id=tenant_id, name="Econ", slug=f"ec-{tenant_id.hex[:6]}"))
    await db_session.flush()
    db_session.add(
        RequestLog(
            tenant_id=tenant_id,
            request_id="r1",
            model="mock-gpt",
            status="completed",
            cache_status="miss",
            cost_actual=Decimal("0.01"),
            cost_without_optimization=Decimal("0.02"),
        )
    )
    await db_session.flush()
    summary = await tenant_economics_summary(db_session, tenant_id)
    assert summary["total_spend_usd"] == "0.01"
    assert summary["total_savings_usd"] == "0.01"