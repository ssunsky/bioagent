from fastapi import APIRouter, HTTPException

from app.platform.gateway import get_gateway, module_dicts

router = APIRouter(tags=["platform"])


@router.get("/platform/modules")
def list_modules() -> list[dict]:
    """平台模块清单。mock/file 模式返回演示或导出数据。"""
    return module_dicts()


@router.get("/platform/tasks/{task_id}")
def get_task(task_id: str) -> dict:
    task = get_gateway().get_task(task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="task not found")
    return {
        "id": task.id,
        "module": task.module,
        "status": task.status,
        "result_url": task.result_url,
    }
