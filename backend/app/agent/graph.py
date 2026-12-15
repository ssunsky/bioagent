"""轻量 Agent 路由与业务节点。

当前实现为纯 Python 状态机，便于无外部依赖运行；
后续可替换为 LangGraph 图（State / Node / Edge / Checkpointer）。
"""

from app.agent.router import extract_tech_type, route_question
from app.agent.state import AgentState
from app.tools.module_catalog import recommend
from app.tools.skill_registry import list_skills, run_skill_tests


def build_graph():
    raise NotImplementedError("LangGraph 版本将在后续迭代接入；当前使用 run_agent 轻量状态机。")


def run_kb_qa(question: str, module: str | None = None) -> AgentState:
    """知识问答：检索 -> 生成（LLM 可用时）-> 返回引用。"""
    from app.rag.llm import generate_answer
    from app.rag.retriever import retrieve

    contexts = retrieve(question, top_k=5, module=module)
    if contexts:
        top_score = contexts[0].get("score", 0.0)
        contexts = [c for c in contexts if c.get("score", 0.0) >= top_score * 0.55]
        seen: set[tuple[str, str]] = set()
        deduped = []
        for ctx in contexts:
            key = (ctx.get("source", ""), ctx.get("section", ""))
            if key in seen:
                continue
            seen.add(key)
            deduped.append(ctx)
        contexts = [
            c
            for c in deduped
            if not (
                c["text"].lstrip().startswith("# ")
                and c.get("section")
                and c["section"] in c["text"][:200]
            )
        ][:3]
    answer = generate_answer(question, contexts)
    return AgentState(
        question=question,
        module=module,
        route="kb_qa",
        answer=answer,
        citations=[
            {"source": c["source"], "section": c.get("section"), "snippet": c["text"][:200]}
            for c in contexts
        ],
        recommendations=[],
        skills=[],
    )


def _run_tool_recommend(question: str) -> AgentState:
    tech_type = extract_tech_type(question)
    recs = recommend(question, tech_type=tech_type, top_k=3)
    if not recs:
        answer = "没有找到合适的分析模块。请补充技术类型（如 TMT / DIA / Label-free / 修饰组）和输入文件。"
    else:
        lines = ["根据你的需求，推荐以下分析模块："]
        for i, m in enumerate(recs, 1):
            lines.append(
                f"{i}. {m.get('title')}（{m.get('name')}）\n"
                f"   适用：{' / '.join(m.get('tech_types', []))}\n"
                f"   输入：{'、'.join(m.get('inputs', []))}；输出：{'、'.join(m.get('outputs', []))}\n"
                f"   理由：{m.get('reason', '')}"
            )
        lines.append("\n下一步：确认技术类型、输入文件和目标产出后，再进入具体分析。")
        answer = "\n".join(lines)
    return AgentState(
        question=question,
        route="tool_recommend",
        answer=answer,
        citations=[
            {"source": "data/platform/modules.json", "section": m.get("title", ""), "snippet": m.get("description", "")}
            for m in recs
        ],
        recommendations=recs,
        skills=[],
    )


def _run_skill(question: str) -> AgentState:
    skills = list_skills()
    q = question.lower()
    targeted = [s for s in skills if s.get("name", "").lower() in q or s.get("title", "") in question]
    tests = [run_skill_tests(s["name"]) for s in (targeted or skills)]
    lines = ["当前 Skill 列表："]
    for s in skills:
        lines.append(f"- {s.get('name')}（{s.get('title')}）｜{s.get('status')}｜{s.get('description')}")
    if targeted:
        lines.append("")
        lines.append("测试结果：")
        for t in tests:
            if not t:
                continue
            lines.append(f"- {t['skill']}：{t['passed']}/{t['total']} passed")
            for r in t["results"]:
                lines.append(f"  · {r['name']}：{r['status']}")
    answer = "\n".join(lines)
    return AgentState(
        question=question,
        route="skill",
        answer=answer,
        citations=[{"source": "data/skills/skills.json", "section": "skills", "snippet": "Skill 注册表"}],
        recommendations=[],
        skills=skills,
    )


def run_agent(question: str, module: str | None = None) -> AgentState:
    """根据意图路由到知识问答 / 模块推荐 / Skill 评测。"""
    route = route_question(question)
    if route == "tool_recommend":
        return _run_tool_recommend(question)
    if route == "skill":
        return _run_skill(question)
    return run_kb_qa(question, module=module)
