import uuid
from decimal import Decimal

import pytest

from tracelens.db.models.request_log import RequestLog
from tracelens.db.models.tenant import Tenant
from tracelens.observe.economics_agg import tenant_cache_status_breakdown


@pytest.mark.integration
@pytest.mark.asyncio
async def test_cache_status_breakdown(db_session) -> None:
    tenant_id = uuid.uuid4()
    db_session.add(Tenant(id=tenant_id, name="C", slug=f"c-{tenant_id.hex[:6]}"))
    await db_session.flush()
    for status in ("exact", "exact", "miss"):
        db_session.add(
            RequestLog(
                tenant_id=tenant_id,
                request_id=f"r-{status}-{uuid.uuid4().hex[:4]}",
                model="mock",
                status="completed",
                cache_status=status,
                cost_actual=Decimal("0"),
                cost_without_optimization=Decimal("0"),
            )
        )
    await db_session.flush()
    rows = await tenant_cache_status_breakdown(db_session, tenant_id)
    by_status = {row["cache_status"]: row["request_count"] for row in rows}
    assert by_status["exact"] == 2
    assert by_status["miss"] == 1