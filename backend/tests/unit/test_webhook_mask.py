from tracelens.security.webhook_mask import mask_webhook_url


def test_mask_long_webhook() -> None:
    url = "https://hooks.example.com/secret/path"
    masked = mask_webhook_url(url)
    assert masked.startswith("https://ho")
    assert masked.endswith("path")
    assert "…" in masked


def test_mask_short_webhook() -> None:
    assert mask_webhook_url("http://x") == "***"