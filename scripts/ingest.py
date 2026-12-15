"""语料入库 CLI。

用法：
    python scripts/ingest.py [corpus_dir] [index_dir]
"""

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))

from app.rag.ingest import ingest_directory  # noqa: E402


def main() -> None:
    corpus = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "data" / "corpus"
    index = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "data" / "index"
    if not corpus.exists():
        raise SystemExit(f"corpus not found: {corpus}")
    count = ingest_directory(corpus, index)
    print(f"done: {count} chunks -> {index}")


if __name__ == "__main__":
    main()
