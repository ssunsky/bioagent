"""轻量检索：jieba 分词 + BM25 + 标题加权 + 相关度门槛。

M1.5 可替换为 BGE-M3 + pgvector + Rerank。
"""

import json
from pathlib import Path

import jieba
from rank_bm25 import BM25Okapi

from app.core.config import settings

STOPWORDS = {
    "的", "了", "吗", "呢", "吧", "啊", "呀", "怎么", "如何", "什么", "为什么",
    "哪些", "哪个", "这个", "那个", "可以", "需要", "请问", "一下", "里", "中",
    "和", "与", "是", "有", "我", "你", "我们", "他们", "它", "在", "对", "把",
    "被", "就", "都", "也", "还", "又", "很", "更", "最", "请", "能", "会",
}


def _tokenize(text: str) -> list[str]:
    tokens: list[str] = []
    for token in jieba.lcut(text.lower()):
        token = token.strip()
        if not token or token in STOPWORDS:
            continue
        if all(not ch.isalnum() for ch in token):
            continue
        tokens.append(token)
    return tokens


class BM25Retriever:
    def __init__(self, chunks: list[dict]):
        self.chunks = chunks
        self._corpus = [
            _tokenize((c.get("section") or "") + " " + (c.get("text") or ""))
            for c in chunks
        ]
        self._corpus_sets = [set(tokens) for tokens in self._corpus]
        self._bm25 = BM25Okapi(self._corpus) if chunks else None

    @classmethod
    def from_index(cls, index_dir: str | None = None) -> "BM25Retriever":
        path = Path(index_dir or settings.index_dir) / "chunks.jsonl"
        if not path.exists():
            return cls([])
        chunks = [
            json.loads(line)
            for line in path.read_text(encoding="utf-8").splitlines()
            if line.strip()
        ]
        return cls(chunks)

    def search(self, query: str, top_k: int = 5, module: str | None = None) -> list[dict]:
        if not self._bm25:
            return []
        query_tokens = _tokenize(query)
        query_set = set(query_tokens)
        if not query_set:
            return []

        scores = self._bm25.get_scores(query_tokens)

        def bonus(chunk: dict) -> float:
            """标题/正文命中加权；英文缩写（GSEA/NES/CIBERSORT）权重更高。

            另外按问法做轻量意图加权：
            - “怎么看 / 说明什么 / 怎么理解”偏结果解读，优先 interpretation/；
            - “是什么 / 做什么 / 用什么软件 / 原理”偏产品说明，优先 handbook/。
            """
            section = (chunk.get("section") or "").lower()
            text = (chunk.get("text") or "").lower()
            source = chunk.get("source") or ""
            value = 0.0
            for token in query_set:
                weight = 10.0 if token.isascii() and len(token) >= 3 else 2.0
                if token in section:
                    value += weight
                elif token in text:
                    value += weight * 0.5
            reading_intent = any(k in query for k in (
                "怎么看", "怎么解读", "如何解读", "解读", "说明什么", "什么意思",
                "怎么理解", "如何理解", "怎么用", "如何用", "怎么区分", "注意什么",
            ))
            if reading_intent and source.startswith("interpretation/"):
                value += 6.0
            guide_intent = any(k in query for k in (
                "是什么", "做什么", "用什么软件", "原理", "分析方法", "主要用途", "有什么作用",
            ))
            if guide_intent and source.startswith("handbook/"):
                value += 6.0
            return value

        ranked = sorted(
            (
                (scores[i] + bonus(chunk), i, chunk)
                for i, chunk in enumerate(self.chunks)
            ),
            key=lambda x: x[0],
            reverse=True,
        )

        results: list[dict] = []
        for score, idx, chunk in ranked:
            if score <= 0:
                continue
            if module and module not in chunk.get("source", ""):
                continue

            overlap = len(query_set & self._corpus_sets[idx]) / len(query_set)
            # 领域外问题（如“今天天气”）通常只有 0 个实词命中，直接拒答。
            if len(query_set) == 1 and overlap < 1.0:
                continue
            if len(query_set) >= 2 and overlap < 0.25:
                continue

            item = dict(chunk)
            item["score"] = float(score)
            item["overlap"] = round(overlap, 3)
            results.append(item)
            if len(results) >= top_k:
                break
        return results


def retrieve(query: str, top_k: int = 5, module: str | None = None) -> list[dict]:
    return BM25Retriever.from_index().search(query, top_k=top_k, module=module)
