from collections.abc import Awaitable, Callable

from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response


class DashboardCacheMiddleware(BaseHTTPMiddleware):
    """Prevent shared caches from storing tenant-scoped dashboard JSON."""

    async def dispatch(
        self,
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        response = await call_next(request)
        if not request.url.path.startswith("/dashboard"):
            return response
        if request.url.path == "/dashboard/live":
            return response
        response.headers["Cache-Control"] = "private, no-store"
        return response