def mask_webhook_url(url: str) -> str:
    cleaned = url.strip()
    if len(cleaned) <= 16:
        return "***"
    return f"{cleaned[:10]}…{cleaned[-6:]}"