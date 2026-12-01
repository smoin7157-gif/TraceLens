# 20 commits — 2025-12-01
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$commits = @(
  @{ f = @("backend/src/tracelens/observe/economics_agg.py"); m = "feat(economics): rank models by spend per tenant" }
  @{ f = @("backend/src/tracelens/api/dashboard.py"); m = "feat(dashboard): cost by model and experiment pagination" }
  @{ f = @("backend/src/tracelens/api/admin_dlq.py"); m = "feat(admin): trim trace DLQ entries" }
  @{ f = @("backend/src/tracelens/main.py"); m = "feat(api): CORS expose headers and startup diagnostics" }
  @{ f = @(".github/workflows/ci.yml"); m = "ci: cancel in-progress runs for same branch" }
  @{ f = @("dashboard/components/EmptyState.tsx"); m = "feat(dashboard): empty list placeholder component" }
  @{ f = @("dashboard/components/TenantGate.tsx"); m = "feat(dashboard): link to settings when tenant missing" }
  @{ f = @("dashboard/app/datasets/page.tsx"); m = "feat(dashboard): datasets page loading and empty states" }
  @{ f = @("dashboard/app/traces/[traceId]/page.tsx"); m = "feat(dashboard): trace tree via fetchDashboard helper" }
  @{ f = @("dashboard/components/LiveChart.tsx"); m = "feat(dashboard): plot live error_count series" }
  @{ f = @("dashboard/app/settings/page.tsx"); m = "feat(dashboard): copy tenant UUID to clipboard" }
  @{ f = @("dashboard/app/cost/page.tsx"); m = "feat(dashboard): top models by spend summary" }
  @{ f = @("dashboard/public/robots.txt"); m = "chore(dashboard): allow search engine crawl default" }
  @{ f = @("docs/runbook.md"); m = "docs: short operations runbook" }
  @{ f = @("docs/admin-cache.md"); m = "docs: document DLQ trim admin endpoint" }
  @{ f = @("docs/dashboard-api.md"); m = "docs: list cost by model route" }
  @{ f = @(
    "backend/tests/integration/test_cost_by_model.py",
    "backend/tests/unit/test_dlq_trim.py",
    "backend/tests/unit/test_cors_expose_headers.py"
  ); m = "test: cost by model, DLQ trim auth, CORS expose" }
  @{ f = @("CHANGELOG.md"); m = "docs: changelog for 2025-12-01 polish" }
  @{ f = @("PROGRESS.md"); m = "docs: session log for cost and ops pass" }
  @{ f = @("scripts/commit-20-day.ps1", "scripts/commit-20-dec1.ps1"); m = "chore(scripts): commit batch helpers for polish passes" }
)

if ($commits.Count -ne 20) { throw "Expected 20 commits" }

foreach ($c in $commits) {
  git add @($c.f)
  git commit -m $c.m
}
Write-Host "Created 20 commits."