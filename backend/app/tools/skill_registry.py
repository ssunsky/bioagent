"""Skill 注册表与测试执行（演示用：module-recommendation 会真实跑推荐用例）。"""

import json

from app.core.config import PROJECT_ROOT
from app.tools.module_catalog import recommend

SKILLS_PATH = PROJECT_ROOT / "data" / "skills" / "skills.json"


def list_skills() -> list[dict]:
    if not SKILLS_PATH.exists():
        return []
    return json.loads(SKILLS_PATH.read_text(encoding="utf-8"))


def get_skill(name: str) -> dict | None:
    for skill in list_skills():
        if skill.get("name") == name:
            return skill
    return None


def run_skill_tests(name: str) -> dict | None:
    skill = get_skill(name)
    if skill is None:
        return None
    results: list[dict] = []
    passed = 0
    for case in skill.get("tests", []):
        if name == "module-recommendation" and case.get("query"):
            recs = recommend(case["query"], top_k=1)
            actual = recs[0]["name"] if recs else None
            ok = actual == case.get("expected")
            results.append({
                "name": case["name"],
                "status": "passed" if ok else "failed",
                "expected": case.get("expected"),
                "actual": actual,
            })
            if ok:
                passed += 1
        elif name == "result-reading" and case.get("query"):
            from app.rag.retriever import retrieve

            ctx = retrieve(case["query"], top_k=3)
            actual = ctx[0]["section"] if ctx else ""
            ok = bool(actual) and case.get("expected_section", "").lower() in actual.lower()
            results.append({
                "name": case["name"],
                "status": "passed" if ok else "failed",
                "expected": case.get("expected_section"),
                "actual": actual,
            })
            if ok:
                passed += 1
        else:
            status = case.get("status", "manual")
            results.append({
                "name": case["name"],
                "status": status,
                "note": case.get("note", "需要真实数据/环境执行"),
            })
            if status == "passed":
                passed += 1
    return {
        "skill": name,
        "title": skill.get("title"),
        "total": len(results),
        "passed": passed,
        "results": results,
    }
