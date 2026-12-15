from datetime import datetime
from pathlib import Path

from fastapi import APIRouter, UploadFile

from app.core.config import settings
from app.schemas import DocumentInfo

router = APIRouter(tags=["documents"])


@router.post("/documents", response_model=DocumentInfo)
async def upload_document(file: UploadFile) -> DocumentInfo:
    """上传文档到语料库。M1 会在这里触发解析、切分和索引。"""
    corpus = Path(settings.corpus_dir)
    corpus.mkdir(parents=True, exist_ok=True)
    target = corpus / Path(file.filename or "unnamed.txt").name
    content = await file.read()
    target.write_bytes(content)
    stat = target.stat()
    return DocumentInfo(
        filename=target.name,
        size=stat.st_size,
        uploaded_at=datetime.fromtimestamp(stat.st_mtime),
    )


@router.get("/documents", response_model=list[DocumentInfo])
def list_documents() -> list[DocumentInfo]:
    corpus = Path(settings.corpus_dir)
    if not corpus.exists():
        return []
    items: list[DocumentInfo] = []
    for path in sorted(corpus.rglob("*")):
        if path.is_file():
            stat = path.stat()
            items.append(
                DocumentInfo(
                    filename=str(path.relative_to(corpus)),
                    size=stat.st_size,
                    uploaded_at=datetime.fromtimestamp(stat.st_mtime),
                )
            )
    return items


@router.post("/documents/ingest")
def ingest_documents() -> dict:
    """重建语料索引。上传文档后调用。"""
    from app.rag.ingest import ingest_directory

    count = ingest_directory(settings.corpus_dir, settings.index_dir)
    return {"chunks": count, "index_dir": settings.index_dir}
