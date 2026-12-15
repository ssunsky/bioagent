import uuid

from fastapi import APIRouter, HTTPException

from app.agent.graph import run_agent
from app.schemas import ChatRequest, ChatResponse, Citation, Recommendation, SkillInfo
from app.tools.module_catalog import list_modules, recommend
from app.tools.skill_registry import list_skills, run_skill_tests

router = APIRouter(tags=["agent"])


def build_chat_response(state: dict, conversation_id: str) -> ChatResponse:
    answer = state.get("answer") or "资料库中没有找到相关内容。建议转人工客服。"
    citations = [
        Citation(source=c.get("source", ""), section=c.get("section"), snippet=c.get("snippet"))
        for c in state.get("citations", [])
    ]
    recs = [
        Recommendation(**{k: r.get(k) for k in Recommendation.model_fields if k in r})
        for r in state.get("recommendations", [])
    ]
    skills = [
        SkillInfo(**{k: s.get(k) for k in SkillInfo.model_fields if k in s})
        for s in state.get("skills", [])
    ]
    return ChatResponse(
        answer=answer,
        citations=citations,
        conversation_id=conversation_id,
        trace_id=str(uuid.uuid4()),
        route=state.get("route"),
        recommendations=recs,
        skills=skills,
    )


@router.post("/agent/chat", response_model=ChatResponse)
def agent_chat(req: ChatRequest) -> ChatResponse:
    conversation_id = req.conversation_id or str(uuid.uuid4())
    try:
        state = run_agent(req.message, module=req.module)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Agent 链路异常: {exc}") from exc
    return build_chat_response(state, conversation_id)


@router.get("/tools/catalog")
def tools_catalog() -> list[dict]:
    return list_modules()


@router.post("/tools/recommend")
def tools_recommend(query: str, tech_type: str | None = None, top_k: int = 3) -> list[dict]:
    return recommend(query, tech_type=tech_type, top_k=top_k)


@router.get("/skills")
def skills() -> list[dict]:
    return list_skills()


@router.post("/skills/{name}/test")
def skill_test(name: str) -> dict:
    result = run_skill_tests(name)
    if result is None:
        raise HTTPException(status_code=404, detail=f"skill not found: {name}")
    return result
