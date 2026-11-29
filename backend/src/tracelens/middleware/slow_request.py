import logging
import time
from collections.abc import Awaitable, Callable

from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response

logger = logging.getLogger(__name__)


class SlowRequestLogMiddleware(BaseHTTPMiddleware):
    """Log requests slower than threshold for ops tuning."""

    def __init__(self, app, threshold_ms: float = 2000.0) -> None:
        super().__init__(app)
        self._threshold_ms = threshold_ms

    async def dispatch(
        self,
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        started = time.perf_counter()
        response = await call_next(request)
        elapsed_ms = (time.perf_counter() - started) * 1000
        if elapsed_ms >= self._threshold_ms:
            request_id = getattr(request.state, "request_id", None)
            logger.warning(
                "slow_request",
                extra={
                    "path": request.url.path,
                    "method": request.method,
                    "elapsed_ms": round(elapsed_ms, 2),
                    "request_id": request_id,
                    "status": response.status_code,
                },
            )
        return response