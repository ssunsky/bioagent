# BioAgent Platform 架构设计

> 版本：v0.1（2026-12-08）
> 范围：蛋白组 / 修饰组学知识库问答 + 分析 Agent；单细胞作为可插拔 Skill Pack。
> 原则：不复用前公司专有代码与数据，使用开源工具与公开/合成数据重建。

---

## 1. 背景与目标

生信分析交付中，重复出现两类问题：

1. **客户看不懂结果**：差异表怎么筛、GSEA 的 NES 怎么解释、CIBERSORT 图代表什么、为什么样本 QC 不过。
2. **分析员重复操作**：同一个模块的参数、输入格式、报错处理，每次都要翻 README 或问人。

平台把这两类问题收敛为两个入口：

| 入口 | 用户 | 输入 | 输出 |
|---|---|---|---|
| 知识库问答 | 客户 / 技术支持 | 自然语言问题、结果表/图 | 带引用的解释、排查建议 |
| 分析 Agent | 生信分析员 | 自然语言分析需求 | 参数确认、任务结果、解读报告 |

非目标：通用聊天、替代人工审核、直接跑前公司算法库。

---

## 2. 用户与场景

- **客户**：问结果含义、参数选择、分析差异、交付周期。
- **技术支持**：需要快速给出有依据的回答，避免幻觉。
- **生信分析员**：发起分析、查参数、复现论文、生成报告。
- **管理员**：文档入库、工具配置、评测集维护。

典型场景：

- “这个差异蛋白表里 Ratio 和 P value 怎么用？”
- “我的样本 PCA 分不开，可能是什么原因？”
- “帮我跑一遍差异统计，FC=1.5，p=0.05，并生成火山图。”
- “GSEA 结果里 NES 为负说明什么？”

---

## 3. 总体架构

```text
┌──────────────────────────────────────────────────────────┐
│ Next.js 前端                                              │
│  知识库问答 / 分析 Agent / 任务面板 / 结果查看 / 引用面板   │
└───────────────────────┬──────────────────────────────────┘
                        │ REST + SSE
┌───────────────────────▼──────────────────────────────────┐
│ FastAPI 后端                                              │
│  认证 / 会话 / 文件 / 任务 / 结果解析 / 评测               │
└───────────────────────┬──────────────────────────────────┘
                        │
┌───────────────────────▼──────────────────────────────────┐
│ LangGraph Agent                                           │
│  Router → Planner → Tool Selector → Validator → Executor  │
│  → Evaluator → Report                                     │
│  ├── RAG（pgvector + BM25 + Rerank + Citation）            │
│  └── Tool Registry / MCP Server                           │
└───────┬───────────────────────────┬──────────────────────┘
        │                           │
┌───────▼────────┐          ┌───────▼──────────────────────┐
│ PostgreSQL      │          │ Docker 沙箱                   │
│ + pgvector      │          │ Python/R/Perl 分析工具         │
├────────────────┤          └──────────────────────────────┘
│ Redis + Celery  │
│ MinIO / S3      │
│ Langfuse        │
└────────────────┘
```

### 分层职责

| 层 | 职责 |
|---|---|
| 前端 | 流式对话、文件上传、任务状态、结果表格/图、引用展示 |
| API | 鉴权、会话、文件、任务、结果、评测接口 |
| Agent | 意图路由、计划、工具选择、参数校验、执行、结果校验、报告 |
| RAG | 文档入库、切分、向量化、混合检索、重排、引用 |
| Tools | 分析模块的 JSON Schema + 执行器 + 结果解析 |
| Job | 长任务队列、沙箱、重试、幂等、资源限制 |
| Eval | 问答与任务评测、回归、Bad Case 管理 |

---

## 4. 知识库问答设计

### 4.1 文档入库

支持的格式：PDF、DOCX、TXT、MD、XLSX、HTML。

处理链路：

```text
上传 → 解析 → 清洗 → 切分 → 元数据 → Embedding → 索引
```

切分策略：

- 按「模块 → 参数 → 常见问题」层级切分；
- 每个 chunk 带元数据：`module`、`parameter`、`version`、`source`、`section`、`page`；
- 参数说明单独成 chunk，避免被长文档淹没；
- 表格按列名 + 行示例切分，保留表头。

### 4.2 检索与回答

```text
Query
 ├── BM25（关键词/参数名）
 ├── 向量检索（BGE-M3）
 └── 合并 → Rerank（BGE-reranker-v2-m3）→ Top-K
        → 上下文组装 → LLM 生成（带引用）
```

回答策略：

- 必须带引用；引用到「文档名 + 章节/参数」；
- 检索不到或置信度低时，明确说「文档未覆盖」，给出转人工建议；
- 不编造参数默认值、阈值、数据库名称；
- 对结果表/图的解释，先描述字段，再给业务含义，最后给注意事项。

### 4.3 评测

- 50 条真实客户问题（脱敏/改写）；
- 指标：引用正确率、答案正确率、幻觉率、拒答准确率、平均响应时间；
- 用 RAGAS 做自动化初筛，人工复核关键样本。

---

## 5. 分析 Agent 设计

### 5.1 状态机

```text
route
  → plan（拆解任务）
  → select_tools（从 Tool Registry 检索）
  → validate_params（JSON Schema + 业务规则）
  → confirm（长任务/写操作人工确认）
  → execute（Celery + Docker 沙箱）
  → parse_result（Excel/CSV/图）
  → interpret（RAG 引用 + LLM）
  → report（Markdown/HTML/PDF）
```

### 5.2 工具 Schema 示例

```json
{
  "name": "diff_statistics",
  "description": "对蛋白组 MS 表做差异统计，输出差异蛋白表、火山图、热图。",
  "input_schema": {
    "type": "object",
    "required": ["ms_table", "repeat_list", "tech_type"],
    "properties": {
      "ms_table": {"type": "string", "description": "MS_identified_information.txt 路径"},
      "repeat_list": {"type": "string", "description": "样本重复分组文件"},
      "tech_type": {"type": "string", "enum": ["TP", "LP", "DP", "SP", "TQ", "LQ", "SC", "DA", "SQ", "SD"]},
      "fc": {"type": "number", "default": 1.3},
      "p_value": {"type": "number", "default": 0.05},
      "fdr": {"type": "number", "default": 0.05}
    }
  },
  "output_schema": {
    "type": "object",
    "properties": {
      "result_dir": {"type": "string"},
      "tables": {"type": "array", "items": {"type": "string"}},
      "plots": {"type": "array", "items": {"type": "string"}}
    }
  },
  "errors": ["INVALID_INPUT", "MISSING_REPEAT", "EXECUTION_FAILED"]
}
```

### 5.3 执行与安全

- Celery 队列：`analysis`、`ingest`、`eval`；
- Docker 沙箱：只读挂载输入、独立输出目录、CPU/内存/超时限制；
- 幂等：`job_id + input_hash` 去重；
- 重试：区分可重试（超时/资源）与不可重试（输入错误）；
- 审计：每步记录工具、参数、结果、token、耗时到 Langfuse。

### 5.4 结果解析

- Excel/CSV：读取表头、行数、显著项数量、Top N；
- 图片：保存路径 + 图注；必要时用视觉模型生成描述；
- 报告：结构化 Markdown，包含「方法、参数、结果摘要、图表、解读、注意事项」。

---

## 6. Skill 体系与单细胞

### 6.1 Skill 结构

```text
skills/<domain>/<skill-name>/
├── SKILL.md          # 何时用、输入输出、步骤、失败模式、示例
├── scripts/          # 可执行脚本
├── references/       # 参数、字段、案例
└── evals/            # 评测用例
```

### 6.2 域划分

```text
skills/
├── proteomics/       # QC、定量、差异统计、功能注释、富集、PPI
├── ptm/              # 修饰位点、激酶、保守性
├── scrna/            # QC、聚类、注释、轨迹、细胞通讯
└── spatial/          # 空间区域、去卷积
```

Agent 通过 Router 选择域；Skill 之间共享文件、任务、RAG、报告、评测等平台能力。

### 6.3 单细胞为什么作为独立 Skill Pack

单细胞与蛋白组共享平台层，但数据模型和工具链差异大：

| 维度 | 蛋白组 | 单细胞 |
|---|---|---|
| 数据 | 蛋白 × 样本强度矩阵，稠密，缺失值 | 细胞 × 基因稀疏计数，dropout、双细胞 |
| QC | CV、缺失率、样本相关性 | nFeature/nCount、线粒体比例、双细胞 |
| 归一化 | log2、中位数/分位数 | 文库大小、log1p、SCTransform、Harmony |
| 分析 | 差异丰度、富集、PPI、PTM | 聚类、UMAP、注释、轨迹、细胞通讯 |
| 算力 | 中等 | 大规模稀疏矩阵，可能需 GPU/分布式 |
| 输出 | 蛋白/位点级 | 细胞类型/簇级 |

因此：平台核心共用，单细胞作为独立 Skill Pack 接入，而不是单独做一个平台。

---

## 7. 数据模型（核心表）

| 表 | 关键字段 |
|---|---|
| `users` | id, email, role, created_at |
| `workspaces` | id, name, owner_id |
| `documents` | id, workspace_id, filename, mime, status, metadata |
| `chunks` | id, document_id, content, metadata, embedding |
| `conversations` | id, user_id, title, created_at |
| `messages` | id, conversation_id, role, content, citations, created_at |
| `tools` | id, name, domain, schema, version, enabled |
| `skills` | id, name, domain, version, path, enabled |
| `jobs` | id, user_id, tool_name, status, input, output, error, started_at, finished_at |
| `job_steps` | id, job_id, step, status, trace, tokens, latency_ms |
| `artifacts` | id, job_id, type, path, meta |
| `eval_cases` | id, type, input, expected, tags |
| `eval_runs` | id, dataset, metrics, created_at |

---

## 8. API 设计（草案）

| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/api/auth/login` | 登录 |
| POST | `/api/chat` | 问答/Agent 对话（SSE） |
| POST | `/api/files` | 上传文件 |
| GET | `/api/jobs` | 任务列表 |
| GET | `/api/jobs/{id}` | 任务详情/步骤 |
| POST | `/api/jobs/{id}/confirm` | 人工确认参数 |
| POST | `/api/kb/documents` | 文档入库 |
| GET | `/api/kb/search` | 检索调试 |
| GET | `/api/tools` | 工具列表 |
| POST | `/api/eval/runs` | 触发评测 |
| GET | `/api/eval/runs/{id}` | 评测结果 |

---

## 9. 技术选型与理由

| 层 | 选择 | 理由 |
|---|---|---|
| 前端 | Next.js 15 + TypeScript + Tailwind + shadcn/ui | 主流、流式对话、组件生态 |
| 后端 | FastAPI + Pydantic v2 | Python 生信生态、类型校验 |
| Agent | LangGraph | 状态机、checkpoint、人在回路 |
| RAG | LlamaIndex / LangChain + BGE-M3 + BGE-reranker | 中文检索效果好 |
| 向量库 | pgvector（起步）→ Milvus/Qdrant | 少一个组件，可平滑扩展 |
| 任务 | Celery + Redis | 成熟、适合长任务 |
| 文件 | MinIO / S3 | 报告、矩阵、图表 |
| 沙箱 | Docker + 资源限制 | 生信脚本隔离 |
| 观测 | Langfuse | 追踪每步工具/参数/token |
| 评测 | RAGAS + 自建任务集 | 问答与任务双评测 |

Dify 用于快速原型和演示，不作为核心；核心用代码原生，便于控制 schema、沙箱、版本和评测。

---

## 10. 评测

### 10.1 知识库问答

- 数据集：50 条客户问题（含 10 条“文档未覆盖”负样本）；
- 指标：引用正确率、答案正确率、幻觉率、拒答准确率；
- 方法：RAGAS 初筛 + 人工复核。

### 10.2 分析 Agent

- 数据集：20 个任务（10 个标准分析、10 个个性化）；
- 指标：任务成功率、工具调用次数、Token 成本、端到端耗时、人工复核时间；
- 回归：每次改 Prompt/工具后跑一遍，记录 Bad Case。

参考 BixBench 的任务式评测设计。

---

## 11. 部署

```text
docker compose up
├── frontend (Next.js)
├── backend (FastAPI)
├── worker (Celery)
├── postgres (pgvector)
├── redis
├── minio
└── langfuse (可选)
```

环境变量：`DATABASE_URL`、`REDIS_URL`、`S3_*`、`ANTHROPIC_API_KEY`、`EMBEDDING_MODEL`、`RERANK_MODEL`。

沙箱镜像：`bioagent-sandbox:latest`，预装 Python/R 分析依赖。

---

## 12. 里程碑

| 阶段 | 内容 | 验收 |
|---|---|---|
| M0 | 架构文档 + README | 本文档 |
| M1 | 知识库问答 MVP | 20 条问题可答，带引用 |
| M2 | 分析 Agent MVP | 5 个工具，3 个任务跑通 |
| M3 | 单细胞 Skill Pack | QC/聚类/注释 3 个 Skill |
| M4 | 评测与 Demo | 50 QA + 20 任务报告，GitHub 开源 |

---

## 13. 风险与合规

- **知识产权**：不复制前公司 `mode` 算法库代码/数据；用开源工具和公开数据重建。
- **数据隐私**：不使用真实患者数据；示例数据脱敏或合成。
- **幻觉**：强制引用、拒答策略、人工复核。
- **沙箱安全**：只读输入、资源限制、禁止外网（按需白名单）。
- **医疗合规**：如涉及临床解读，明确“仅供科研/辅助，不构成诊断”。

---

## 14. 待确认

1. 首个 Demo 的范围：只做知识库问答，还是问答 + 1 个分析工具？
2. 模型与预算：Claude / Qwen / DeepSeek 的选择。
3. 部署环境：本地 Docker 还是云服务器。
4. 是否公开 GitHub：公开则严格使用开源/合成数据。

---

## 15. 轻量 Agent 实现（2026-12 更新）

当前版本用纯 Python 状态机实现 Agent 路由，便于无外部依赖运行；后续可替换为 LangGraph 图。

```text
用户问题
  → route_question
      ├── tool_recommend：module_catalog.recommend（关键词 + 技术类型 + 输入/输出打分）
      ├── skill：skill_registry.list_skills / run_skill_tests
      └── kb_qa：retriever（BM25）→ generate_answer（LLM 或抽取式）→ 引用
```

- 模块目录：`data/platform/modules.json`（name、title、category、tech_types、inputs、outputs、keywords）
- Skill 注册表：`data/skills/skills.json`（proteomics-diff-analysis、result-reading、module-recommendation）
- 评测：`scripts/eval.py`（QA 12 题 + 推荐 10 题 + Skill 测试）
- 数据需求：见 `data/DATA_REQUIREMENTS.md`
