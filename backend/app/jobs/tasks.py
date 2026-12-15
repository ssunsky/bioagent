from celery import Celery

from app.core.config import settings

celery_app = Celery("bioagent", broker=settings.redis_url, backend=settings.redis_url)
celery_app.conf.task_routes = {"app.jobs.tasks.*": {"queue": "analysis"}}


@celery_app.task(name="ping")
def ping() -> str:
    return "pong"


@celery_app.task(name="run_tool")
def run_tool(tool_name: str, payload: dict) -> dict:
    """M2：在 Docker 沙箱中执行分析工具。"""
    return {
        "tool": tool_name,
        "status": "not_implemented",
        "message": "M2 将接入 Docker 沙箱执行。",
        "payload": payload,
    }
