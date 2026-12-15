# 生信 Agent 与科研问答系统 后端

FastAPI + LangGraph + RAG 的后端骨架。

## 目录

```text
backend/
├── app/
│   ├── api/          # health / chat / documents / jobs
│   ├── agent/        # LangGraph 状态机（M2）
│   ├── rag/          # 入库、BM25 检索、LLM 生成
│   ├── tools/        # 工具注册表（M2）
│   ├── jobs/         # Celery 任务（M2）
│   ├── core/         # 配置
│   └── schemas/      # Pydantic 模型
├── tests/
├── Dockerfile
└── pyproject.toml
```

## 本地运行

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS / Linux
# source .venv/bin/activate

pip install -e ".[dev]"
uvicorn app.main:app --reload --port 8000
```

打开 <http://localhost:8000/docs> 查看接口。

## 当前可用接口

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/health` | 健康检查 |
| POST | `/api/chat` | 知识库问答（检索 + 生成/抽取，带引用） |
| POST | `/api/documents` | 上传语料 |
| GET | `/api/documents` | 语料列表 |
| POST | `/api/documents/ingest` | 重建索引 |
| GET | `/api/platform/modules` | 平台模块清单（mock/file 适配层） |
| GET | `/api/platform/tasks/{id}` | 任务状态（file 模式读取导出数据） |
| GET/POST | `/api/jobs` | 任务占位（M2） |

## 问答链路

```text
问题 → jieba + BM25 检索 → 标题/缩写加权 → 相关度门槛
     → 去重 / 过滤文档导语 → Top-3
     → LLM 生成（已配置）或抽取式回答（未配置/失败）
     → 答案 + 引用
```

领域外问题（如“今天天气怎么样”）会因为实词命中不足而拒答，并建议转人工。

## 测试

```bash
pytest -q
```
