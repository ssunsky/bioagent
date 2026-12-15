"""LLM 生成：优先走 DeepSeek API，其次 Anthropic API，未配置或失败时退回抽取式回答。"""

import re

import httpx

from app.core.config import settings

SYSTEM_PROMPT = """你是「生信 Agent 与科研问答系统」的科研问答助手。
你的回答必须只基于用户提供的<资料>，不得编造参数、阈值、数据库名称或结论。
回答结构：
1. 直接结论
2. 字段 / 图表含义
3. 生物或统计解读（如适用）
4. 注意事项
5. 依据（引用资料编号与来源）
如果资料不足，明确说“资料未覆盖”，并建议转人工客服。
不得给出医疗诊断或治疗建议。"""


def build_prompt(question: str, contexts: list[dict]) -> str:
    blocks = []
    for i, ctx in enumerate(contexts, 1):
        blocks.append(
            f"[{i}] 来源：{ctx['source']}｜章节：{ctx.get('section', '')}\n{ctx['text']}"
        )
    return "资料：\n" + "\n\n".join(blocks) + f"\n\n问题：{question}"


def _strip_markdown(line: str) -> str:
    line = re.sub(r"^#{1,6}\s*", "", line)
    return line.replace("**", "").strip()


def extractive_answer(question: str, contexts: list[dict]) -> str:
    """无 LLM 时的降级：把最相关章节整理成可读的要点，而不是原样堆文本。"""
    if not contexts:
        return "资料库中没有找到相关内容。建议转人工客服，或补充具体模块、技术类型和结果文件信息。"

    top = contexts[0]
    lines = [line.strip() for line in top["text"].splitlines() if line.strip()]
    body = [line for line in lines if not line.startswith("#")]

    bullets: list[str] = []
    notes: list[str] = []
    plain: list[str] = []
    for line in body:
        cleaned = _strip_markdown(line.lstrip("-• ").strip())
        if line.startswith(("-", "•")):
            if cleaned:
                bullets.append(cleaned)
        elif line.startswith(("注意", "误读", "说明", "常见原因")):
            notes.append(cleaned)
        else:
            plain.append(cleaned)

    title = top.get("section", "")
    out: list[str] = []
    if title:
        out.append(f"【{title}】")
    if bullets:
        out.append("要点：")
        out.extend(f"- {item}" for item in bullets[:8])
    elif plain:
        out.extend(plain[:3])
    if notes:
        out.append("注意：")
        out.extend(f"- {item.replace('注意：', '', 1).replace('误读：', '', 1).strip()}" for item in notes[:3])
    out.append(f"依据：{top['source']}｜{title}")

    if len(contexts) > 1:
        extra = [f"{c['source']}｜{c.get('section', '')}" for c in contexts[1:3]]
        out.append("相关：" + "；".join(extra))
    return "\n".join(out)


def _anthropic_url(base: str) -> str:
    base = base.rstrip("/")
    return base + ("/messages" if base.endswith("/v1") else "/v1/messages")


def _call_deepseek(question: str, contexts: list[dict]) -> str:
    base = settings.deepseek_base_url.rstrip("/")
    url = base + ("/chat/completions" if base.endswith("/v1") else "/v1/chat/completions")
    headers = {
        "Authorization": f"Bearer {settings.deepseek_api_key}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": settings.deepseek_model,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": build_prompt(question, contexts)},
        ],
        "temperature": 0.2,
        "max_tokens": 900,
    }
    with httpx.Client(timeout=60) as client:
        resp = client.post(url, headers=headers, json=payload)
        resp.raise_for_status()
        data = resp.json()
    return data["choices"][0]["message"]["content"]


def _call_anthropic(question: str, contexts: list[dict]) -> str:
    base = settings.anthropic_base_url
    headers = {"content-type": "application/json", "anthropic-version": "2023-06-01"}
    if settings.anthropic_api_key:
        headers["x-api-key"] = settings.anthropic_api_key
    elif settings.anthropic_auth_token:
        headers["authorization"] = f"Bearer {settings.anthropic_auth_token}"
    else:
        raise RuntimeError("no Anthropic credential configured")

    payload = {
        "model": settings.anthropic_model,
        "max_tokens": 900,
        "system": SYSTEM_PROMPT,
        "messages": [{"role": "user", "content": build_prompt(question, contexts)}],
    }
    with httpx.Client(timeout=60) as client:
        resp = client.post(_anthropic_url(base), headers=headers, json=payload)
        resp.raise_for_status()
        data = resp.json()
    return data["content"][0]["text"]


def generate_answer(question: str, contexts: list[dict]) -> str:
    if not contexts:
        return extractive_answer(question, contexts)
    try:
        if settings.deepseek_api_key:
            return _call_deepseek(question, contexts)
    except Exception as exc:  # 网络/额度/网关异常时降级，不暴露密钥
        print(f"[llm] deepseek failed, try fallback: {exc}")
    try:
        if settings.anthropic_base_url and (
            settings.anthropic_api_key or settings.anthropic_auth_token
        ):
            return _call_anthropic(question, contexts)
    except Exception as exc:  # 网络/额度/网关异常时降级，不暴露密钥
        print(f"[llm] fallback to extractive: {exc}")
    return extractive_answer(question, contexts)
