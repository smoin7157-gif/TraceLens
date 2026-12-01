from tracelens.observe import live_metrics


def test_snapshot_includes_error_count() -> None:
    live_metrics._ring.clear()
    live_metrics.record_gateway_outcome("success")
    live_metrics.record_gateway_outcome("auth_error")
    snap = live_metrics.snapshot(window_seconds=60)
    assert snap["error_count"] == 1.0
    assert snap["sample_count"] == 2.0