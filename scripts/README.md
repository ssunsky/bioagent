# Scripts

| 脚本 | 用途 |
|---|---|
| `ingest.py` | 扫描 `data/corpus`，切分并写入 `data/index/chunks.jsonl` |
| `eval.py` | 评测入口（M1 先放样例问题，后续接指标） |

## 用法

```bash
python scripts/ingest.py data/corpus data/index
python scripts/eval.py
```
