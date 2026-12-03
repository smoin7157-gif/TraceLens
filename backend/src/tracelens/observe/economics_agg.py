import uuid
from decimal import Decimal

from datetime import date

from sqlalchemy import case, cast, func, select
from sqlalchemy.types import Date
from sqlalchemy.ext.asyncio import AsyncSession

from tracelens.db.models.request_log import RequestLog


async def tenant_economics_summary(
    session: AsyncSession,
    tenant_id: uuid.UUID,
) -> dict[str, object]:
    savings_expr = RequestLog.cost_without_optimization - RequestLog.cost_actual
    cache_hit_expr = case(
        (RequestLog.cache_status.in_(("exact", "semantic")), 1),
        else_=0,
    )
    stmt = select(
        func.count(RequestLog.id),
        func.coalesce(func.sum(savings_expr), 0),
        func.coalesce(func.sum(cache_hit_expr), 0),
        func.coalesce(func.sum(RequestLog.cost_actual), 0),
    ).where(RequestLog.tenant_id == tenant_id)
    count, savings_sum, cache_hits, spend_sum = (await session.execute(stmt)).one()
    count_i = int(count or 0)
    savings_dec = savings_sum or Decimal("0")
    return {
        "request_count": count_i,
        "total_savings_usd": str(savings_dec),
        "total_spend_usd": str(spend_sum or Decimal("0")),
        "avg_savings_per_request_usd": str(savings_dec / count_i) if count_i else "0",
        "cache_hit_rate": (int(cache_hits or 0) / count_i) if count_i else 0.0,
    }


async def tenant_daily_savings(
    session: AsyncSession,
    tenant_id: uuid.UUID,
    *,
    days: int = 14,
) -> list[dict[str, object]]:
    savings_expr = RequestLog.cost_without_optimization - RequestLog.cost_actual
    day_col = cast(RequestLog.created_at, Date)
    stmt = (
        select(
            day_col,
            func.count(RequestLog.id),
            func.coalesce(func.sum(savings_expr), 0),
        )
        .where(RequestLog.tenant_id == tenant_id)
        .group_by(day_col)
        .order_by(day_col.desc())
        .limit(days)
    )
    rows = (await session.execute(stmt)).all()
    items: list[dict[str, object]] = []
    for day_val, count, savings in rows:
        day_str = day_val.isoformat() if isinstance(day_val, date) else str(day_val)
        items.append(
            {
                "day": day_str,
                "request_count": int(count or 0),
                "savings_usd": str(savings or Decimal("0")),
            }
        )
    return list(reversed(items))


async def tenant_cache_status_breakdown(
    session: AsyncSession,
    tenant_id: uuid.UUID,
) -> list[dict[str, object]]:
    stmt = (
        select(
            RequestLog.cache_status,
            func.count(RequestLog.id),
        )
        .where(RequestLog.tenant_id == tenant_id)
        .group_by(RequestLog.cache_status)
        .order_by(func.count(RequestLog.id).desc())
    )
    rows = (await session.execute(stmt)).all()
    return [
        {"cache_status": status or "unknown", "request_count": int(count or 0)} for status, count in rows
    ]


async def tenant_top_models_by_spend(
    session: AsyncSession,
    tenant_id: uuid.UUID,
    *,
    limit: int = 10,
) -> list[dict[str, object]]:
    stmt = (
        select(
            RequestLog.model,
            func.count(RequestLog.id),
            func.coalesce(func.sum(RequestLog.cost_actual), 0),
        )
        .where(RequestLog.tenant_id == tenant_id)
        .group_by(RequestLog.model)
        .order_by(func.coalesce(func.sum(RequestLog.cost_actual), 0).desc())
        .limit(limit)
    )
    rows = (await session.execute(stmt)).all()
    return [
        {
            "model": model,
            "request_count": int(count or 0),
            "spend_usd": str(spend or Decimal("0")),
        }
        for model, count, spend in rows
    ]


async def tenant_security_summary(
    session: AsyncSession,
    tenant_id: uuid.UUID,
) -> dict[str, object]:
    blocked_expr = case((RequestLog.status != "completed", 1), else_=0)
    stmt = select(
        func.count(RequestLog.id),
        func.coalesce(func.sum(blocked_expr), 0),
    ).where(RequestLog.tenant_id == tenant_id)
    total, blocked = (await session.execute(stmt)).one()
    total_i = int(total or 0)
    return {
        "tenant_id": str(tenant_id),
        "blocked_or_error_requests": int(blocked or 0),
        "total_reviewed": total_i,
    }
