# Operations runbook (short)

## Trace DLQ backed up

1. `GET /admin/observe/trace-dlq` — inspect sample payloads.
2. Fix root cause (often Postgres down or bad JSON).
3. `POST /admin/observe/trace-dlq/requeue` with `{ "count": N }` to replay.
4. `DELETE /admin/observe/trace-dlq?count=N` to drop poison messages after archiving.

## Dashboard empty on Vercel

- Confirm `NEXT_PUBLIC_TRACELENS_API_URL` and API `CORS_ORIGINS`.
- Tenant UUID must be set in Settings (valid UUID format).

## High gateway latency

- Check `tracelens_gateway_latency_seconds` in Prometheus.
- Review `slow_request` logs and provider circuit states on `/health/providers`.