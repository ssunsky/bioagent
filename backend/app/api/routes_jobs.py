import uuid
from datetime import datetime

from fastapi import APIRouter

from app.schemas import JobInfo

router = APIRouter(tags=["jobs"])

_JOBS: dict[str, JobInfo] = {}


@router.get("/jobs", response_model=list[JobInfo])
def list_jobs() -> list[JobInfo]:
    return list(_JOBS.values())


@router.get("/jobs/{job_id}", response_model=JobInfo)
def get_job(job_id: str) -> JobInfo:
    return _JOBS[job_id]


@router.post("/jobs", response_model=JobInfo)
def create_job(tool: str) -> JobInfo:
    """M2 会接入 Celery + Docker 沙箱；当前只记录任务。"""
    job = JobInfo(
        id=str(uuid.uuid4()),
        tool=tool,
        status="queued",
        created_at=datetime.utcnow(),
        message="任务队列尚未接入，等待 M2 实现。",
    )
    _JOBS[job.id] = job
    return job
