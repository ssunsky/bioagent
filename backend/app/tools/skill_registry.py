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
        elif name == "proteomics-diff-analysis" and case.get("type") == "diff":
            from app.tools.diff_analysis import analyze

            fixture_dir = PROJECT_ROOT / "data" / "evals" / "diff_test"
            kwargs = {
                "ms_path": fixture_dir / case["ms"],
                "repeat_path": fixture_dir / case["repeat"],
                "group_a": case["group_a"],
                "group_b": case["group_b"],
            }
            if "fc" in case:
                kwargs["fc"] = case["fc"]
            res = analyze(**kwargs)
            exp = case.get("expect", {})
            ok = True
            for key, want in exp.items():
                if key == "ok":
                    ok = ok and (res.get("ok") == want)
                elif key.startswith("min_"):
                    ok = ok and ((res.get(key[4:]) or 0) >= want)
                elif key.startswith("max_"):
                    ok = ok and ((res.get(key[4:]) or 0) <= want)
                elif key == "error":
                    ok = ok and (res.get("error") == want)
                elif key == "missing":
                    ok = ok and (want in (res.get("missing") or []))
            results.append({
                "name": case["name"],
                "status": "passed" if ok else "failed",
                "expected": exp,
                "actual": {k: res.get(k) for k in ("ok", "error", "missing", "up", "down", "filtered_missing")},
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
