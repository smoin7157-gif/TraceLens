# Changelog

## Unreleased

### 2025-12-03 polish

- FastAPI lifespan startup logs; cache outcome breakdown; budget pagination; tenant search.
- Dashboard cache outcomes, CSV export, skip link, API uptime in banner.

### 2025-12-01 polish

- Cost breakdown by model, DLQ trim, CORS exposed headers, CI concurrency.
- Dashboard: trace detail via BFF helper, live chart errors, empty states, robots.txt.

### 2025-11-30 polish

- Public `/dashboard/meta`, trace stats, economics spend fields, API key pagination.
- Live metrics error counts, health uptime, dashboard `Cache-Control: private`.
- Dashboard pages: loading/error UX, trace formatting, `.env.example`.

### UX & dashboard

- API status banner, active sidebar nav, loading/error states, pagination on traces/cost.
- Overview daily savings and 30s auto-refresh.
- Tenant UUID validation in settings.

### API & ops

- `X-Response-Time`, slow-request logging, readiness `503`, gateway latency histogram.
- Rate limit remaining headers; dashboard meta; masked alert webhooks; paginated dashboard lists.
- Migration `011` trace/request_log indexes; admin get tenant by slug.

### Security

- SSRF-safe validation for alert and budget webhook URLs; block link-local and metadata hosts.

### Performance

- Semantic cache lookups use pgvector cosine distance with HNSW index (migration `009`).
- Semantic cache writes upsert on `(tenant_id, model, request_hash)`.

### Operations

- Admin APIs: purge exact/semantic cache, cache stats, trace DLQ peek/requeue.
- Prometheus: `tracelens_cache_lookup_total`, `tracelens_trace_dlq_total`.
- Observe DB indexes (migration `010`).
- Dashboard Vercel deployment guide (`docs/vercel.md`).