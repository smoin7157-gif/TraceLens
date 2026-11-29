from prometheus_client import CONTENT_TYPE_LATEST, Counter, Histogram, generate_latest

GATEWAY_REQUESTS = Counter(
    "tracelens_gateway_requests_total",
    "Total gateway chat requests",
    ["outcome"],
)

TRACE_ENQUEUE_TOTAL = Counter(
    "tracelens_trace_enqueue_total",
    "Trace enqueue attempts",
    ["result"],
)

TRACE_ENQUEUE_DURATION = Histogram(
    "tracelens_trace_enqueue_seconds",
    "Time spent enqueueing traces to Redis",
    buckets=(0.0005, 0.001, 0.002, 0.005, 0.01, 0.05, 0.1),
)

TRACE_WORKER_PROCESSED = Counter(
    "tracelens_trace_worker_processed_total",
    "Traces persisted by worker",
    ["result"],
)

EVAL_WORKER_PROCESSED = Counter(
    "tracelens_eval_worker_processed_total",
    "Eval jobs processed by worker",
    ["result"],
)

CACHE_LOOKUP_TOTAL = Counter(
    "tracelens_cache_lookup_total",
    "Gateway cache lookup outcomes",
    ["kind"],
)

TRACE_DLQ_TOTAL = Counter(
    "tracelens_trace_dlq_total",
    "Trace payloads moved to DLQ after worker failures",
)

GATEWAY_LATENCY = Histogram(
    "tracelens_gateway_latency_seconds",
    "Wall time for /v1/chat/completions handler",
    buckets=(0.05, 0.1, 0.25, 0.5, 1.0, 2.5, 5.0, 10.0, 30.0),
)


def metrics_response_body() -> tuple[bytes, str]:
    return generate_latest(), CONTENT_TYPE_LATEST
