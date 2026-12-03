#!/usr/bin/env bash
set -euo pipefail
API="${TRACELENS_API_URL:-http://localhost:8000}"
curl -fsS "$API/health" | grep -q '"status":"ok"'
curl -fsS "$API/health/ready" | grep -q '"status"'
echo "health checks ok"