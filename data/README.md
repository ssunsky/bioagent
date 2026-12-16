# 语料库说明

## 目录约定

```text
data/
├── corpus/                 # 原始文档（本地私有，不提交）
│   ├── platform/           # 云平台操作手册、FAQ、错误码
│   ├── modules/            # 各分析模块 README / 参数说明
│   ├── interpretation/     # 结果解读 FAQ
│   ├── handbook/           # 产品手册 Markdown（script 生成）
│   ├── reports/            # 结果模板、报告样例
│   └── sop/                # 内部 SOP
├── index/                  # 入库生成（chunks.jsonl、后续向量索引）
└── evals/                  # 评测集（问答对、任务）
```

## 产品手册导入

将《生信分析百宝箱》PDF 放在项目上级目录，执行：

```bash
python scripts/import_handbook.py
```

会在 `data/corpus/handbook/` 生成按分类和产品分节的 Markdown。

## 入库

```bash
python scripts/ingest.py data/corpus data/index
```

或：

```bash
make ingest
```

## 重要提醒

- `mode/` 是前公司的专有算法库，**不要**把其中的代码、注释库、测试数据复制到公开仓库。
- 本地演示如需使用前公司文档，请放在 `data/corpus/` 并保持仓库私有。
- 公开 Demo 请使用开源文档、合成数据或公开数据集（GEO / PRIDE）。
- 客户真实数据必须脱敏，禁止包含患者信息。
