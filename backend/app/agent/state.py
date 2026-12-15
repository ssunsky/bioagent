from typing import Any, Literal, TypedDict


class AgentState(TypedDict, total=False):
    """轻量 Agent 状态：在路由 / 检索 / 推荐 / Skill 评测之间传递。"""

    question: str
    module: str | None
    route: Literal["kb_qa", "tool_recommend", "skill", "unknown"]
    plan: list[str]
    tool_calls: list[dict[str, Any]]
    observations: list[dict[str, Any]]
    answer: str
    citations: list[dict[str, Any]]
    recommendations: list[dict[str, Any]]
    skills: list[dict[str, Any]]
    error: str | None
