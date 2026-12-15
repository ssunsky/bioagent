"""分析模块目录与推荐：结构化字段 + 关键词匹配 + 技术类型过滤。"""

import json
from pathlib import Path

import jieba

from app.core.config import PROJECT_ROOT

MODULES_PATH = PROJECT_ROOT / "data" / "platform" / "modules.json"


def load_modules() -> list[dict]:
    if not MODULES_PATH.exists():
        return []
    return json.loads(MODULES_PATH.read_text(encoding="utf-8"))


def list_modules() -> list[dict]:
    return load_modules()


def _tokens(text: str) -> list[str]:
    return [t for t in jieba.lcut(text.lower()) if len(t.strip()) >= 2]


def _tech_hits(query: str, module: dict, tech_type: str | None) -> list[str]:
    hits: list[str] = []
    q = query.lower()
    if tech_type:
        if tech_type in module.get("tech_types", []):
            hits.append(tech_type)
        return hits
    tech_map = {
        "TMT": ["tmt"],
        "DIA": ["dia", "4d"],
        "Label-free": ["label-free", "label free", "lfq", "非标记"],
        "PTM": ["修饰", "ptm", "磷酸化", "乙酰化", "糖基化"],
        "宏蛋白组": ["宏蛋白", "宏基因组", "metaproteom"],
        "单细胞": ["单细胞", "single cell", "scrna"],
        "转录组": ["转录组", "rna-seq", "rnaseq"],
        "TPP": ["tpp", "热蛋白"],
        "临床队列": ["临床", "随访", "队列"],
    }
    for tt in module.get("tech_types", []):
        if any(k in q for k in tech_map.get(tt, [tt.lower()])):
            hits.append(tt)
    return hits


def recommend(query: str, tech_type: str | None = None, top_k: int = 3) -> list[dict]:
    """按关键词、技术类型、输入/输出字段给模块打分，返回 Top-K。"""
    q = query.lower()
    q_tokens = set(_tokens(query))
    scored: list[tuple[float, dict, list[str]]] = []

    for module in load_modules():
        score = 0.0
        reasons: list[str] = []

        for kw in module.get("keywords", []):
            if kw.lower() in q:
                score += 3.0
                reasons.append(f"命中关键词「{kw}」")

        title = (module.get("title") or "").lower()
        name = (module.get("name") or "").lower()
        if (title and title in q) or (name and name in q):
            score += 5.0
            reasons.append(f"直接提到「{module.get('title') or module.get('name')}」")

        for field in ("inputs", "outputs"):
            for term in module.get(field, []):
                if term.lower() in q or any(tok in term.lower() for tok in q_tokens if len(tok) >= 2):
                    score += 1.2
                    reasons.append(f"{'输入' if field == 'inputs' else '输出'}匹配「{term}」")

        tech_hits = _tech_hits(query, module, tech_type)
        if tech_hits:
            score += 4.0
            reasons.append("适用技术类型：" + "、".join(tech_hits))

        desc_tokens = set(
            _tokens(" ".join([module.get("title", ""), module.get("description", "")] + module.get("keywords", [])))
        )
        overlap = len(q_tokens & desc_tokens)
        score += overlap * 0.4

        if score > 0:
            scored.append((score, module, reasons))

    scored.sort(key=lambda x: x[0], reverse=True)
    results: list[dict] = []
    for score, module, reasons in scored[:top_k]:
        item = dict(module)
        item["score"] = round(score, 2)
        item["reason"] = "；".join(dict.fromkeys(reasons[:5])) or "关键词匹配"
        results.append(item)
    return results
