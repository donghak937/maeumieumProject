from typing import Any

from fastapi import FastAPI

from app.config import get_settings

settings = get_settings()

app = FastAPI(
    title="마음이음 API",
    version="0.1.0",
    description="마음이음 서비스 API",
)


@app.get("/health", tags=["system"])
async def health() -> dict[str, Any]:
    return {
        "success": True,
        "data": {
            "status": "ok",
            "service": "api-server",
            "environment": settings.app_env,
        },
    }

