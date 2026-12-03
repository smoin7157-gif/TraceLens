# Release checklist

- [ ] `alembic upgrade head` on staging
- [ ] `pytest -q` and `npm run build` in `dashboard/`
- [ ] Verify `/health/ready` and `/metrics` scrape
- [ ] Set `CORS_ORIGINS` for production Vercel URL
- [ ] Redeploy API then dashboard; smoke-test Overview + Cost export