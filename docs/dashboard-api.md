# Dashboard BFF routes

Prefix: `/dashboard` (tenant scoping via `tenant_id` query param unless noted).

| Route | Auth gate | Description |
|-------|-----------|-------------|
| `GET /meta` | Public | API version metadata |
| `GET /live` | Public | SSE live gateway metrics |
| `GET /overview` | Optional token | Economics + daily savings |
| `GET /traces/stats` | Optional | Total trace count |
| `GET /traces` | Optional | Paginated trace list |
| `GET /cost/recent` | Optional | Paginated request economics |
| `GET /cost/by-model` | Optional | Top models by spend |

When `DASHBOARD_READ_TOKEN` is set, send `Authorization: Bearer <token>` or `X-Dashboard-Token`.