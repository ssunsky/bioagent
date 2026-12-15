from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from app.api import (
    routes_agent,
    routes_chat,
    routes_documents,
    routes_health,
    routes_jobs,
    routes_platform,
)
from app.core.config import settings

app = FastAPI(title=settings.app_name, version="0.1.0")

STATIC_DIR = Path(__file__).parent / "static"

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

for router in (
    routes_health.router,
    routes_chat.router,
    routes_agent.router,
    routes_documents.router,
    routes_jobs.router,
    routes_platform.router,
):
    app.include_router(router, prefix=settings.api_prefix)


@app.get("/", include_in_schema=False)
def index():
    return FileResponse(STATIC_DIR / "index.html")
