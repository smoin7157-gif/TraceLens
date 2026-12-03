# 20 commits — 2025-12-03
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$commits = @(
  @{ f = @("backend/src/tracelens/main.py"); m = "refactor(api): replace startup on_event with lifespan" }
  @{ f = @("backend/src/tracelens/observe/economics_agg.py"); m = "feat(economics): cache status breakdown per tenant" }
  @{ f = @("backend/src/tracelens/api/dashboard.py"); m = "feat(dashboard): cache breakdown on overview and route" }
  @{ f = @("backend/src/tracelens/db/repositories/budget.py"); m = "feat(budgets): paginated budget listing" }
  @{ f = @("backend/src/tracelens/api/admin_budgets.py"); m = "feat(admin): budget list pagination and masked webhooks" }
  @{ f = @("backend/src/tracelens/db/repositories/tenant.py"); m = "feat(admin): tenant search by name or slug" }
  @{ f = @("backend/src/tracelens/api/admin_tenants.py"); m = "feat(admin): GET tenants search endpoint" }
  @{ f = @("backend/src/tracelens/gateway/health.py"); m = "fix(health): no-store cache on provider health" }
  @{ f = @("dashboard/components/ApiStatusBanner.tsx"); m = "feat(dashboard): show API uptime in status banner" }
  @{ f = @("dashboard/app/layout.tsx"); m = "a11y(dashboard): skip link to main content" }
  @{ f = @("dashboard/components/PageHeader.tsx"); m = "feat(dashboard): reusable page header component" }
  @{ f = @("dashboard/lib/useTenantId.ts"); m = "feat(dashboard): reactive tenant id hook" }
  @{ f = @("dashboard/app/page.tsx"); m = "feat(dashboard): overview cache outcomes section" }
  @{ f = @("dashboard/app/cost/page.tsx"); m = "feat(dashboard): export recent cost rows as CSV" }
  @{ f = @("dashboard/app/security/page.tsx"); m = "feat(dashboard): security summary refresh control" }
  @{ f = @("dashboard/app/alerts/page.tsx"); m = "feat(dashboard): alerts list refresh control" }
  @{ f = @("dashboard/app/datasets/page.tsx"); m = "feat(dashboard): show dataset created timestamps" }
  @{ f = @("scripts/health-check.sh"); m = "chore(scripts): curl smoke test for health endpoints" }
  @{ f = @("docs/release-checklist.md"); m = "docs: pre-release verification checklist" }
  @{ f = @(
    "backend/tests/integration/test_cache_breakdown.py",
    "backend/tests/integration/test_tenant_search.py",
    "CHANGELOG.md",
    "PROGRESS.md",
    "scripts/commit-20-dec3.ps1"
  ); m = "test: cache breakdown and tenant search; log dec-03 pass" }
)

if ($commits.Count -ne 20) { throw "Expected 20 commits" }

foreach ($c in $commits) {
  git add @($c.f)
  git commit -m $c.m
}
Write-Host "Created 20 commits."