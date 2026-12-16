# BioAgent 生信知识问答

一个个人练手项目：把蛋白组 / 修饰组常见分析模块的说明和结果解读问题整理成知识库，做了检索问答、模块推荐和几个 Skill 测试。

## 在线演示

- 静态页面：https://ssunsky.github.io/bioagent/
- 本地预览：`cd docs && python -m http.server 8080`
- 页面文件：`docs/index.html` + `docs/styles.css` + `docs/app.js` + `docs/data.js`（纯前端，不调用后端或大模型）

## 功能

- **知识问答**：把整理的 Markdown 文档切分后写入 `chunks.jsonl`，用 jieba 分词 + BM25 检索；后端可选调用 DeepSeek API 生成回答，没配 key 时从检索结果里摘取答案，并带上引用。
- **模块推荐**：维护 52 个分析模块的目录（适用技术类型、输入、输出、关键词），按关键词、技术类型、输入输出打分，返回前 3 个模块和理由。
- **Skill 测试**：3 个 Skill 带测试用例：`module-recommendation`（16 条）、`result-reading`（16 条）、`proteomics-diff-analysis`（6 条，用合成 MS 表和分组文件）。
- **问题分流**：按问题里的关键词分到知识问答、模块推荐或 Skill 列表。

## 技术栈

- 后端：FastAPI、Pydantic v2、httpx
- 检索：jieba、rank_bm25、Markdown 语料
- 大模型：DeepSeek API（OpenAI 兼容接口，可选）
- 数据：numpy、pandas
- 测试：pytest、自写评测脚本

## 目录结构

```text
bioagent/
├── backend/app/
│   ├── api/          # REST 接口
│   ├── agent/        # 路由与 Agent 流程
│   ├── rag/          # 文档入库、BM25 检索、LLM 调用
│   └── tools/        # 模块目录、Skill 注册表、差异分析
├── data/
│   ├── platform/modules.json    # 52 个模块目录
│   ├── skills/skills.json       # 3 个 Skill 与测试用例
│   └── evals/                   # 问答、推荐、差异分析测试数据
├── docs/             # 静态演示页面与说明
├── scripts/          # 入库、导入文档、评测脚本
└── frontend/         # 前端骨架
```

## 快速开始

```bash
cd bioagent/backend
python -m pip install fastapi "uvicorn[standard]" pydantic-settings httpx python-multipart jieba rank-bm25 python-docx pypdf biopython numpy pandas

cd ..
python scripts/ingest.py
python scripts/eval.py
cd backend && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

打开 <http://127.0.0.1:8000>。

可选环境变量（`.env.example` 里有示例）：

```bash
DEEPSEEK_API_KEY=你的 key
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-flash
```

## 样例问题

- 差异蛋白表里的 Ratio 和 P value 怎么用？
- GSEA 结果里 NES 为负说明什么？
- 我有 TMT 定量表，想做差异分析并出火山图
- 差异蛋白想做 GO 和 KEGG 富集，出气泡图
- 测试一下 module-recommendation 这个 skill

## API

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/health` | 健康检查 |
| POST | `/api/chat` | 统一入口（自动分流问答/推荐/Skill） |
| POST | `/api/agent/chat` | Agent 入口 |
| GET | `/api/tools/catalog` | 模块目录 |
| POST | `/api/tools/recommend` | 模块推荐（query / tech_type / top_k） |
| GET | `/api/skills` | Skill 列表 |
| POST | `/api/skills/{name}/test` | 运行 Skill 测试 |
| POST/GET | `/api/documents` | 上传/列出语料 |
| POST | `/api/documents/ingest` | 重建索引 |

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

## 说明

- 仓库里只有示例数据、合成测试数据和公开资料整理的内容。
- `data/corpus/` 与 `data/index/` 不入库，按上面的命令在本地生成。
- 自定义 PDF 文档可以用 `scripts/import_handbook.py` 转成 Markdown 后重新入库。
