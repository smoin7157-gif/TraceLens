# 20 commits — 2025-11-30 platform polish
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$commits = @(
  @{ f = @("backend/src/tracelens/middleware/dashboard_gate.py"); m = "fix(dashboard): allow unauthenticated /dashboard/meta" }
  @{ f = @("backend/src/tracelens/observe/economics_agg.py"); m = "feat(economics): expose spend and avg savings per request" }
  @{ f = @("backend/src/tracelens/observe/live_metrics.py"); m = "feat(metrics): live snapshot includes error_count" }
  @{ f = @("backend/src/tracelens/db/repositories/api_key.py"); m = "feat(admin): paginate API key listing in repository" }
  @{ f = @("backend/src/tracelens/api/admin_keys.py"); m = "feat(admin): list API keys with limit and offset" }
  @{ f = @("backend/src/tracelens/middleware/dashboard_cache.py"); m = "feat(dashboard): private no-store cache headers" }
  @{ f = @("backend/src/tracelens/main.py"); m = "feat(health): process uptime and dashboard cache middleware" }
  @{ f = @("backend/src/tracelens/api/dashboard.py"); m = "feat(dashboard): trace count stats endpoint" }
  @{ f = @("dashboard/app/providers/page.tsx"); m = "feat(dashboard): provider health refresh and errors" }
  @{ f = @("dashboard/app/alerts/page.tsx"); m = "feat(dashboard): alerts loading states and webhook preview" }
  @{ f = @("dashboard/app/security/page.tsx"); m = "feat(dashboard): security summary error UX and block rate" }
  @{ f = @("dashboard/app/prompts/page.tsx"); m = "feat(dashboard): prompts page loading and error states" }
  @{ f = @("dashboard/app/page.tsx"); m = "feat(dashboard): overview spend stat card" }
  @{ f = @("dashboard/app/traces/page.tsx"); m = "feat(dashboard): trace totals and formatted timestamps" }
  @{ f = @("dashboard/app/globals.css"); m = "a11y(dashboard): focus-visible outline styles" }
  @{ f = @("dashboard/app/not-found.tsx"); m = "feat(dashboard): custom 404 page" }
  @{ f = @("dashboard/lib/format.ts"); m = "feat(dashboard): locale-aware date formatting helper" }
  @{ f = @(".env.example"); m = "docs: root environment variable template" }
  @{ f = @("docs/dashboard-api.md"); m = "docs: dashboard BFF route reference" }
  @{ f = @(
    "backend/tests/unit/test_dashboard_gate_meta.py",
    "backend/tests/unit/test_live_metrics_errors.py",
    "backend/tests/unit/test_health_uptime.py",
    "backend/tests/unit/test_dashboard_cache_headers.py",
    "backend/tests/integration/test_economics_summary_fields.py",
    "backend/tests/integration/test_trace_stats_dashboard.py",
    "CHANGELOG.md",
    "PROGRESS.md",
    "README.md"
  ); m = "test: dashboard polish coverage and update changelogs" }
)

if ($commits.Count -ne 20) { throw "Expected 20 commits, got $($commits.Count)" }

foreach ($c in $commits) {
  git add @($c.f)
  git commit -m $c.m
}
Write-Host "Created 20 commits."