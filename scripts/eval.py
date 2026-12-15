"""评测入口：知识问答检索 + 模块推荐 + Skill 测试。"""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))

from app.rag.retriever import retrieve  # noqa: E402
from app.tools.module_catalog import recommend  # noqa: E402
from app.tools.skill_registry import run_skill_tests  # noqa: E402

QA_CASES = ROOT / "data" / "evals" / "qa_cases.jsonl"
REC_CASES = ROOT / "data" / "evals" / "recommend_cases.jsonl"


def eval_qa() -> None:
    cases = [json.loads(l) for l in QA_CASES.read_text(encoding="utf-8").splitlines() if l.strip()]
    hit1 = hit3 = 0
    mrr = 0.0
    for case in cases:
        ctx = retrieve(case["question"], top_k=5)
        rank = None
        for i, c in enumerate(ctx, 1):
            if case.get("source", "") in c.get("source", "") and case["section"].lower() in (c.get("section") or "").lower():
                rank = i
                break
        hit1 += rank == 1
        hit3 += bool(rank and rank <= 3)
        mrr += (1.0 / rank) if rank else 0
    n = len(cases)
    print("=== QA retrieval ===")
    print(f"cases: {n} | hit@1: {hit1}/{n} | hit@3: {hit3}/{n} | MRR: {mrr / n:.3f}")


def eval_recommend() -> None:
    cases = [json.loads(l) for l in REC_CASES.read_text(encoding="utf-8").splitlines() if l.strip()]
    hit1 = hit3 = 0
    for case in cases:
        recs = recommend(case["query"], top_k=3)
        names = [r["name"] for r in recs]
        expected = case["expected"]
        hit1 += bool(names and names[0] in expected)
        hit3 += any(x in expected for x in names)
        mark = "✓" if names and names[0] in expected else "✗"
        print(f"{mark} {case['query']} -> {names[:3]}")
    n = len(cases)
    print("=== Module recommendation ===")
    print(f"cases: {n} | hit@1: {hit1}/{n} | hit@3: {hit3}/{n}")


def eval_skills() -> None:
    print("=== Skill tests ===")
    for name in ("module-recommendation", "proteomics-diff-analysis", "result-reading"):
        res = run_skill_tests(name)
        if res:
            print(f"{name}: {res['passed']}/{res['total']} passed")


if __name__ == "__main__":
    eval_qa()
    eval_recommend()
    eval_skills()
