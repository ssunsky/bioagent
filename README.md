# 生信 Agent 与科研问答系统

面向生物医药 / 蛋白组学场景的 **生信智能客服与 Agent/Skill 系统**：知识库问答 + 分析模块推荐 + Skill 评测。

## 在线演示

- 静态演示（GitHub Pages，内置 52 个模块 / 3 个 Skill / 产品手册 FAQ，支持中英文切换，默认中文）：https://ssunsky.github.io/bioagent/ （备用：https://ssunsky.github.io/bio-db-platform-demo/bioagent/）
- 本地预览：`cd docs && python -m http.server 8080`
- 演示页面结构：`docs/index.html` + `docs/styles.css` + `docs/app.js` + `docs/data.js`（纯前端，不调用真实大模型）

## 功能

- **知识问答**：解析模块 README、SOP、结果模板、平台手册与《生信分析百宝箱 2024》产品手册（5 大类 56 个产品），回答平台操作、产品说明、参数含义、结果解读；带引用，资料未覆盖时拒答并建议转人工。
- **产品手册入库**：`scripts/import_handbook.py` 将 PDF 手册按目录产品切分清洗为 Markdown（`data/corpus/handbook/`），保留应用场景、分析方法与图表展示说明。
- **分析模块推荐**：PostgreSQL/JSON 52 个模块的目录（输入格式、参数、输出、适用技术类型）+ 关键词/技术类型/输入输出打分，推荐 Top-3 模块并说明理由。
- **Skill 管理与测试**：Skill 注册表（proteomics-diff-analysis、result-reading、module-recommendation）；`module-recommendation`、`result-reading`、`proteomics-diff-analysis` 均可真实跑测试用例（后者使用 `data/evals/diff_test/` 合成夹具）。
- **Agent 路由**：轻量状态机把问题路由到「知识问答 / 模块推荐 / Skill 评测」，当前纯 Python 实现，后续可替换为 LangGraph 图。

## 架构一览

```text
Next.js / 静态前端
  ├── 智能对话（问答 / 推荐 / Skill 测试）
  ├── 模块目录
  └── Skill 评测
        │ REST + SSE（预留）
FastAPI 后端
  ├── /api/chat → Agent Router
  │     ├── kb_qa：BM25 检索 → 引用 / 抽取式回答 / LLM
  │     ├── tool_recommend：模块目录打分
  │     └── skill：Skill 注册表 + 测试
  ├── /api/tools/catalog、/api/tools/recommend
  ├── /api/skills、/api/skills/{name}/test
  └── /api/documents、/api/documents/ingest、/api/platform/modules
        │
PostgreSQL  Redis/Celery  MinIO  Docker 沙箱  Langfuse（规划）
```

详细设计见 [`docs/architecture.md`](docs/architecture.md)，数据需求见 [`data/DATA_REQUIREMENTS.md`](data/DATA_REQUIREMENTS.md)。

## 技术栈

- 前端：Next.js 15、TypeScript、Tailwind CSS（MVP 使用后端自带静态页面）
- 后端：FastAPI、Pydantic v2、SQLAlchemy、Alembic
- Agent：轻量状态机（LangGraph 规划中）
- RAG：jieba + BM25（M1）；规划 BGE-M3 + pgvector/Milvus + Reranker
- 任务：Celery + Redis（占位）
- 存储：PostgreSQL、MinIO
- 部署：Docker Compose
- 评测：自建 QA 集 + 推荐集 + Skill 测试

## 快速开始（MVP）

```bash
cd bioagent/backend
python -m pip install fastapi "uvicorn[standard]" pydantic-settings httpx python-multipart jieba rank-bm25 python-docx pypdf

cd ..
# 可选：把《生信分析百宝箱》PDF 转为知识库 Markdown（需本地放置 PDF）
python scripts/import_handbook.py
python scripts/ingest.py

cd backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

打开 <http://127.0.0.1:8000>。Windows 也可运行 `scripts/start.bat`。

### 样例问题

- 差异蛋白表里的 Ratio 和 P value 怎么用？
- GSEA 结果里 NES 为负说明什么？
- 我有 TMT 定量表，想做差异分析并出火山图
- 差异蛋白想做 GO 和 KEGG 富集，出气泡图
- 测试一下 module-recommendation 这个 skill

## API

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/health` | 健康检查 |
| POST | `/api/chat` | 统一入口（自动路由问答/推荐/Skill） |
| POST | `/api/agent/chat` | 同上，显式 Agent 入口 |
| GET | `/api/tools/catalog` | 模块目录 |
| POST | `/api/tools/recommend` | 模块推荐（query / tech_type / top_k） |
| GET | `/api/skills` | Skill 列表 |
| POST | `/api/skills/{name}/test` | 运行 Skill 测试 |
| POST/GET | `/api/documents` | 上传/列出语料 |
| POST | `/api/documents/ingest` | 重建索引 |
| GET | `/api/platform/modules` | 平台模块（mock/file 适配层） |

## 评测

```bash
python scripts/eval.py
```

```text
=== QA retrieval ===
cases: 71 | hit@1: 71/71 | hit@3: 71/71 | MRR: 1.000
=== Module recommendation ===
cases: 40 | hit@1: 40/40 | hit@3: 40/40
=== Skill tests ===
module-recommendation: 16/16 passed
result-reading: 16/16 passed
proteomics-diff-analysis: 6/6 passed
```

## 测试

```bash
cd backend && pytest -q
```

## 当前状态

- [x] 业务与产品梳理
- [x] 架构设计文档
- [x] 知识库问答 MVP
- [x] 分析模块推荐 MVP
- [x] Skill 列表与测试接口
- [ ] LangGraph 版本 Agent 编排
- [ ] BGE-M3 + Milvus 混合检索
- [x] Skill 真实数据执行与评测（合成夹具，可替换真实数据）

## 数据与合规

- `data/corpus/` 下的训练/演示语料（含 mode 模块 README 与产品手册 Markdown）仅本地使用，已 gitignore；PDF 原文件不提交。
- 公开仓库只放示例/合成数据；公司文档与客户数据需脱敏并保持私有。
- 本项目为个人学习与求职作品，不复用前公司专有算法库代码与数据。
