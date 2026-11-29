# Creates 40 atomic commits for the platform pass (run from repo root).
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$commits = @(
  @{ f = @("backend/src/tracelens/security/webhooks.py"); m = "security: SSRF-safe webhook URL validation" }
  @{ f = @("backend/src/tracelens/observe/alerts.py"); m = "feat(observe): validate alert webhook URLs at creation" }
  @{ f = @("backend/src/tracelens/api/admin_budgets.py"); m = "feat(admin): validate budget webhook on create" }
  @{ f = @("backend/src/tracelens/security/budgets.py"); m = "fix(budgets): drop unsafe webhook delivery targets" }
  @{ f = @("backend/alembic/versions/009_semantic_hnsw.py"); m = "db: HNSW index and dedupe hash for semantic cache" }
  @{ f = @("backend/alembic/versions/010_observe_indexes.py"); m = "db: composite indexes for evals prompts and alerts" }
  @{ f = @("backend/src/tracelens/db/models/semantic_cache.py"); m = "chore(db): unique constraint on semantic cache hash" }
  @{ f = @("backend/src/tracelens/optimize/semantic.py"); m = "perf(cache): pgvector lookup and upsert semantic entries" }
  @{ f = @("backend/src/tracelens/api/admin_cache.py"); m = "feat(admin): tenant exact and semantic cache operations" }
  @{ f = @("backend/src/tracelens/api/admin_dlq.py"); m = "feat(admin): trace DLQ peek and requeue" }
  @{ f = @("backend/src/tracelens/main.py"); m = "chore(api): mount cache and DLQ admin routers" }
  @{ f = @("backend/src/tracelens/db/repositories/tenant.py"); m = "feat(admin): paginate tenant list query" }
  @{ f = @("backend/src/tracelens/api/admin_tenants.py"); m = "feat(admin): get tenant by id and list offset" }
  @{ f = @("backend/src/tracelens/api/admin_observe.py"); m = "feat(admin): fetch experiment and safe alert create" }
  @{ f = @("backend/src/tracelens/observe/metrics.py"); m = "feat(metrics): cache lookup and trace DLQ counters" }
  @{ f = @("backend/src/tracelens/pipeline/stages/cache_lookup.py"); m = "feat(pipeline): record cache lookup prometheus labels" }
  @{ f = @("backend/src/tracelens/workers/trace_worker.py"); m = "feat(worker): increment trace DLQ counter on failure" }
  @{ f = @("backend/tests/unit/test_webhooks.py"); m = "test: webhook SSRF validation cases" }
  @{ f = @("backend/tests/unit/test_metrics_endpoint.py"); m = "test: expose cache and DLQ prometheus series" }
  @{ f = @("backend/tests/unit/test_alert_webhook_validation.py"); m = "test: reject unsafe alert webhook in create" }
  @{ f = @("backend/tests/unit/test_tenant_repo_pagination.py"); m = "test: tenant repository list offset" }
  @{ f = @("docs/vercel.md"); m = "docs: host Next.js dashboard on Vercel" }
  @{ f = @("dashboard/vercel.json"); m = "chore(dashboard): Vercel framework settings" }
  @{ f = @("dashboard/.env.example"); m = "docs(dashboard): environment variable template" }
  @{ f = @("dashboard/README.md"); m = "docs(dashboard): local and Vercel quick notes" }
  @{ f = @("dashboard/next.config.mjs"); m = "chore(dashboard): disable X-Powered-By header" }
  @{ f = @("README.md"); m = "docs: link Vercel dashboard deployment guide" }
  @{ f = @("docs/deployment.md"); m = "docs: deployment cross-link for Vercel UI" }
  @{ f = @("SECURITY.md"); m = "docs(security): webhook SSRF hardening note" }
  @{ f = @("CHANGELOG.md"); m = "docs: changelog for platform hardening pass" }
  @{ f = @("docs/admin-cache.md"); m = "docs: admin cache and trace DLQ API reference" }
  @{ f = @("docs/metrics.md"); m = "docs: prometheus metric catalog" }
  @{ f = @("CONTRIBUTING.md"); m = "docs: link admin cache operational APIs" }
  @{ f = @("PROGRESS.md"); m = "docs: log platform hardening session" }
  @{ f = @("ARCHITECTURE.md"); m = "docs: Vercel dashboard and admin ops in architecture" }
  @{ f = @("scripts/requeue-trace-dlq.sh"); m = "chore(scripts): curl helper to requeue trace DLQ" }
  @{ f = @("scripts/purge-semantic-cache.sh"); m = "chore(scripts): curl helper to purge semantic cache" }
  @{ f = @("scripts/README.md"); m = "docs(scripts): operational script index" }
  @{ f = @("docker-compose.yml"); m = "chore(compose): document CORS_ORIGINS for Vercel UI" }
  @{ f = @("docs/ci.md"); m = "docs: CI verification notes after platform migrations" }
)

if ($commits.Count -ne 40) { throw "Expected 40 commits, got $($commits.Count)" }

foreach ($c in $commits) {
  git add @($c.f)
  git commit -m $c.m
}
Write-Host "Created $($commits.Count) commits."