# Troubleshooting

## Vercel dashboard cannot reach API

1. Set `NEXT_PUBLIC_TRACELENS_API_URL` in Vercel to a **public** HTTPS API URL.
2. Add the Vercel hostname to API `CORS_ORIGINS`.
3. If `DASHBOARD_READ_TOKEN` is set on the API, mirror it in `NEXT_PUBLIC_DASHBOARD_TOKEN`.

The dashboard shows an API status banner when `/health` fails.

## `/health/ready` returns 503

Postgres or Redis is unreachable. Check `DATABASE_URL`, `REDIS_URL`, and network policy. Orchestrators should stop routing traffic while status is `degraded`.

## Rate limits

Clients receive `429` with `Retry-After`. Successful responses may include `X-RateLimit-Remaining` after the rate limit stage runs.

## Slow requests

Requests over **2s** log `slow_request` with `request_id`. Use `X-Response-Time` on any response for quick profiling.

## Semantic cache after upgrade

Run `alembic upgrade head` through migration `011` for listing indexes and `009` for HNSW.