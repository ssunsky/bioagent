import uuid

from fastapi import APIRouter, HTTPException

from app.agent.graph import run_agent
from app.api.routes_agent import build_chat_response
from app.schemas import ChatRequest, ChatResponse

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest) -> ChatResponse:
    """统一入口：知识问答 / 模块推荐 / Skill 评测。"""
    conversation_id = req.conversation_id or str(uuid.uuid4())
    try:
        state = run_agent(req.message, module=req.module)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"问答链路异常: {exc}") from exc
    return build_chat_response(state, conversation_id)
