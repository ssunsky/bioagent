"""文档入库：解析 -> 清洗 -> 按章节切分 -> 写出 chunks.jsonl。

M1 不依赖向量库，先用 BM25 做检索；M1.5 再接 pgvector/BGE。
"""

import hashlib
import json
import re
from pathlib import Path
from typing import Iterator

SUPPORTED_SUFFIXES = {".txt", ".md", ".markdown", ".docx", ".pdf"}


def read_text(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix in {".txt", ".md", ".markdown"}:
        return path.read_text(encoding="utf-8", errors="ignore")
    if suffix == ".docx":
        from docx import Document

        doc = Document(str(path))
        return "\n".join(p.text for p in doc.paragraphs if p.text.strip())
    if suffix == ".pdf":
        from pypdf import PdfReader

        reader = PdfReader(str(path))
        return "\n".join(page.extract_text() or "" for page in reader.pages)
    raise ValueError(f"unsupported file type: {path.suffix}")


def iter_documents(root: Path) -> Iterator[tuple[Path, str]]:
    for path in sorted(root.rglob("*")):
        if path.is_file() and path.suffix.lower() in SUPPORTED_SUFFIXES:
            try:
                yield path, read_text(path)
            except Exception as exc:  # 单个文件失败不影响整体入库
                print(f"[ingest] skip {path}: {exc}")


def _split_sections(text: str) -> list[tuple[str, str]]:
    """按 Markdown 标题切分；没有标题时整篇作为一个 section。"""
    lines = text.splitlines()
    sections: list[tuple[str, str]] = []
    title = ""
    buf: list[str] = []
    for line in lines:
        match = re.match(r"^(#{1,6})\s+(.*)$", line)
        if match:
            if buf:
                body = "\n".join(buf).strip()
                if body:
                    sections.append((title, body))
            title = match.group(2).strip()
            buf = [line]
        else:
            buf.append(line)
    if buf:
        body = "\n".join(buf).strip()
        if body:
            sections.append((title, body))
    return sections or [("", text.strip())]


def _split_long(body: str, max_chars: int) -> list[str]:
    paragraphs = [p.strip() for p in body.split("\n") if p.strip()]
    chunks: list[str] = []
    buffer = ""
    for para in paragraphs:
        if len(buffer) + len(para) + 1 <= max_chars:
            buffer = f"{buffer}\n{para}" if buffer else para
            continue
        if buffer:
            chunks.append(buffer)
        while len(para) > max_chars:
            chunks.append(para[:max_chars])
            para = para[max_chars:]
        buffer = para
    if buffer:
        chunks.append(buffer)
    return chunks


def chunk_text(text: str, max_chars: int = 800) -> list[tuple[str, str]]:
    """返回 [(section, chunk), ...]。"""
    result: list[tuple[str, str]] = []
    for title, body in _split_sections(text):
        for piece in _split_long(body, max_chars):
            if len(piece.strip()) < 20:
                continue
            result.append((title, piece.strip()))
    return result


def ingest_directory(root: str | Path, index_dir: str | Path) -> int:
    root = Path(root)
    index_dir = Path(index_dir)
    index_dir.mkdir(parents=True, exist_ok=True)
    out = index_dir / "chunks.jsonl"
    count = 0
    with out.open("w", encoding="utf-8") as fh:
        for path, text in iter_documents(root):
            rel = path.relative_to(root).as_posix()
            for i, (section, chunk) in enumerate(chunk_text(text)):
                chunk_id = hashlib.md5(f"{rel}:{i}".encode()).hexdigest()
                record = {
                    "id": chunk_id,
                    "source": rel,
                    "section": section or path.stem,
                    "chunk_index": i,
                    "text": chunk,
                }
                fh.write(json.dumps(record, ensure_ascii=False) + "\n")
                count += 1
    print(f"[ingest] wrote {count} chunks -> {out}")
    return count
