# 32 commits — UX, observability, and ops polish (repo root).
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$commits = @(
  @{ f = @("backend/src/tracelens/security/rate_limit.py"); m = "feat(rate-limit): return remaining quota to pipeline" }
  @{ f = @("backend/src/tracelens/pipeline/stages/rate_limit.py"); m = "feat(pipeline): store rate limit remaining in context" }
  @{ f = @("backend/src/tracelens/middleware/timing.py"); m = "feat(middleware): X-Response-Time on every response" }
  @{ f = @("backend/src/tracelens/middleware/slow_request.py"); m = "feat(middleware): log requests slower than 2s" }
  @{ f = @("backend/src/tracelens/main.py"); m = "chore(api): register timing and slow-request middleware" }
  @{ f = @("backend/src/tracelens/observe/metrics.py"); m = "feat(metrics): gateway chat latency histogram" }
  @{ f = @("backend/src/tracelens/gateway/chat.py"); m = "feat(gateway): record latency and rate-limit headers" }
  @{ f = @("backend/src/tracelens/api/health_ready.py"); m = "fix(health): return 503 when readiness checks fail" }
  @{ f = @("backend/src/tracelens/security/webhook_mask.py"); m = "feat(security): mask webhook URLs for dashboard" }
  @{ f = @("backend/src/tracelens/observe/economics_agg.py"); m = "feat(observe): tenant daily savings aggregation" }
  @{ f = @("backend/alembic/versions/011_trace_request_log_indexes.py"); m = "db: indexes for trace and request log paging" }
  @{ f = @("backend/src/tracelens/api/dashboard.py"); m = "feat(dashboard-api): meta, pagination, daily savings, masked hooks" }
  @{ f = @("backend/src/tracelens/api/admin_tenants.py"); m = "feat(admin): resolve tenant by slug" }
  @{ f = @("dashboard/components/LoadingState.tsx"); m = "feat(dashboard): shared loading placeholder" }
  @{ f = @("dashboard/components/ErrorState.tsx"); m = "feat(dashboard): shared error alert component" }
  @{ f = @("dashboard/components/ApiStatusBanner.tsx"); m = "feat(dashboard): API reachability status banner" }
  @{ f = @("dashboard/components/SidebarNav.tsx"); m = "feat(dashboard): active route highlighting in sidebar" }
  @{ f = @("dashboard/components/Sidebar.tsx"); m = "refactor(dashboard): use SidebarNav client component" }
  @{ f = @("dashboard/lib/api.ts"); m = "feat(dashboard): fetch timeout, query params, richer errors" }
  @{ f = @("dashboard/lib/settings.ts"); m = "feat(dashboard): validate tenant UUID before save" }
  @{ f = @("dashboard/app/layout.tsx"); m = "feat(dashboard): SEO metadata and API status banner" }
  @{ f = @("dashboard/app/page.tsx"); m = "feat(dashboard): overview errors, refresh, daily savings" }
  @{ f = @("dashboard/app/traces/page.tsx"); m = "feat(dashboard): trace list pagination and env filter" }
  @{ f = @("dashboard/app/cost/page.tsx"); m = "feat(dashboard): cost pagination and model filter" }
  @{ f = @("dashboard/app/settings/page.tsx"); m = "fix(dashboard): reject invalid tenant UUID on save" }
  @{ f = @("backend/tests/unit/test_webhook_mask.py"); m = "test: webhook URL masking" }
  @{ f = @("backend/tests/unit/test_timing_middleware.py"); m = "test: response timing header" }
  @{ f = @("backend/tests/unit/test_dashboard_meta.py"); m = "test: dashboard meta endpoint" }
  @{ f = @("backend/tests/unit/test_health_ready.py"); m = "test: readiness may return 503" }
  @{ f = @("backend/tests/unit/test_metrics_endpoint.py"); m = "test: gateway latency metric registered" }
  @{ f = @("docs/troubleshooting.md"); m = "docs: Vercel API and readiness troubleshooting" }
  @{ f = @(".github/ISSUE_TEMPLATE/bug_report.yml"); m = "chore: GitHub bug report issue form" }
  @{ f = @("CHANGELOG.md"); m = "docs: changelog for UX and ops polish" }
  @{ f = @("README.md"); m = "docs: link troubleshooting guide" }
  @{ f = @("PROGRESS.md"); m = "docs: session log for UX polish pass" }
  @{ f = @("docs/deployment.md"); m = "docs: document readiness 503 behavior" }
)

if ($commits.Count -lt 30) { throw "Expected at least 30 commits" }

foreach ($c in $commits) {
  git add @($c.f)
  git commit -m $c.m
}
Write-Host "Created $($commits.Count) commits."