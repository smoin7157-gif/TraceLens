import uuid

import pytest

from tracelens.db.models.tenant import Tenant
from tracelens.db.repositories.tenant import TenantRepository


@pytest.mark.integration
@pytest.mark.asyncio
async def test_tenant_search_by_slug_fragment(db_session) -> None:
    unique = uuid.uuid4().hex[:8]
    db_session.add(Tenant(id=uuid.uuid4(), name="Acme", slug=f"search-{unique}"))
    await db_session.flush()
    found = await TenantRepository(db_session).search(query=unique, limit=5)
    assert any(t.slug == f"search-{unique}" for t in found)