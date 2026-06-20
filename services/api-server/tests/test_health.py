import asyncio

from httpx import ASGITransport, AsyncClient, Response

from app.config import get_settings
from app.main import app


async def get(path: str) -> Response:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        return await client.get(path)


def test_health_returns_standard_success_response() -> None:
    response = asyncio.run(get("/health"))
    assert response.status_code == 200
    assert response.json() == {
        "success": True,
        "data": {
            "status": "ok",
            "service": "api-server",
            "environment": get_settings().app_env,
        },
    }


def test_unknown_route_returns_not_found() -> None:
    response = asyncio.run(get("/not-found"))
    assert response.status_code == 404
