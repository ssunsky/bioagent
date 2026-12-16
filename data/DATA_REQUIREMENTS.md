# 数据需求清单（结合 mode 文件夹重新分析）

> 本文档根据 `D:\AI\task\demo_1207_findwork\mode` 重新整理。
> 实际目录为：`mode/初分析、标准分析/`（初分析 + 标准分析 11 个模块）与 `mode/个性化/`（个性化算法/小工具 40 个模块）。
> 已根据模块 README/说明整理出 52 个模块目录，并复制部分 README 到 `data/corpus/modules/` 做知识库。

## 一、已从 mode 中提取并接入 BioAgent 的内容

### 1. 模块目录（已写入 `data/platform/modules.json`，共 52 个）

**初分析（4）**
- `pre_analysis`：质控、鉴定、定量基础结果
- `pipeline_ident`：定性分析流程
- `pipeline_quant`：定量分析流程（简易/完整报告）
- `pre_Rplot`：初分析图表

**标准分析（7）**
- `diff_statistics`：差异统计（FC、P value、FDR、火山图、热图、聚类）
- `functional_annotation`：GO / KEGG / COG / Subcellular / Domain / Reactome / TF / WikiPathways 等注释
- `functional_classification`：功能分类统计与图表
- `PPI`：蛋白互作网络（鉴定/差异/自定义列表）
- `Q_classification`：按 Ratio/P/CV 做定量质量分类
- `repeat_analysis`：重复序列 / 低复杂度区域分析
- `std_Rplot`：标准分析图表（LQPe、Mfuzz、ssGSEA、STY、tissue 等）

**个性化（41）**
- 富集/通路：`Enrich`、`GSEA`、`GseaVis`、`ssGSEA`、`MapMan`、`causalPath`、`Humanbase`
- 免疫/生存/分型：`CIBERSORT`、`survival`、`Molecular_Subtype`、`Molecular_Subtype_CCP`、`Unsupervised_Clustering`
- 修饰/激酶/结构：`PTMdrugs`、`PTR`、`Kinase_Analysis`、`conserved`、`icelogo`、`secondary_structure`、`secondary_structure_boxplot`、`drawProteins`、`Secreted`、`Druggability`
- 转录/代谢/多组学：`transcript_cross`、`transmeta_cross`、`metabolite_cross`、`MultiOmicsViz`
- 统计/预处理：`diff_test`、`pairedT`、`StatisticalTest`、`imputation`、`GroupFileConvert`、`Overlap_Analysis`、`volcano_plot`、`three_line_table`
- 机器学习/动力学/网络：`MachineLearning`、`Molecular_Dynamics`、`WGCNA`、`PPI`（个性化）
- 其他：`TPP`、`TF_Activity`、`TF_Analysis`

### 2. 已接入的模块说明

已复制以下模块 README / 说明到 `data/corpus/modules/`（本地，已 gitignore）：

`pre_analysis`（docx）、`pipeline_quant`、`diff_statistics`、`functional_annotation`、`functional_classification`、`PPI`、`Q_classification`、`repeat_analysis`、`Enrich`、`GSEA`、`survival`、`TF_Activity`、`Druggability`、`Kinase_Analysis`、`MachineLearning`、`Molecular_Dynamics`（T1.md）、`Molecular_Subtype`、`Molecular_Subtype_CCP`、`PTR`、`WGCNA`、`transcript_cross`、`metabolite_cross`、`imputation`、`StatisticalTest`、`Overlap_Analysis`、`Secreted`、`TPP` 等。

### 3. 产品手册知识库（2026-12-16 新增）

- 来源：《生信手册 v4.0.1（百宝箱 2024 版本）》PDF，共 124 页；由 `scripts/import_handbook.py` 转为 Markdown 存入 `data/corpus/handbook/`（本地，已 gitignore）。
- 覆盖 5 大类共 56 个产品：标准报告 11、数据中心 3、科学作图 9、算法模块 21、联合分析 12；每个产品保留应用场景、分析方法、图表展示说明（已移除价格与联系方式）。
- 对应补充 40 条手册 QA 评测问题（`data/evals/qa_cases.jsonl` 中 source 为 `handbook/`），并在检索中加入“结果解读 / 产品说明”问法意图加权。

入库结果：334 个 chunk；QA 71/71、模块推荐 40/40、module-recommendation 16/16、result-reading 16/16、proteomics-diff-analysis 6/6。

## 二、还需要你确认 / 提供的数据

### P0（必须）

1. **平台模块 ↔ mode 目录映射**
   - 云平台上展示的模块名、模块 ID、是否对客户开放（哪些是内部算法）。
   - “个性化”目录是否就等于你说的“个性化算法_小工具”；是否需要拆成“个性化算法”和“小工具”两类。
2. **每个模块的输入 / 输出 / 参数**
   - 输入文件（MS 表列名、repeat_list/group 格式、注释库版本）；
   - 必填/可选参数与默认值；
   - 输出文件（表格、图、报告）及字段含义。
   - 目前多来自 README，部分 README 只有内部路径或缺失说明（如 CIBERSORT、survival、GseaVis、PTMdrugs、transmeta_cross、Unsupervised_Clustering 等无 readme）。
3. **真实客户问答集（30–50 条，脱敏）**
   - 问题 + 期望答案要点 + 应引用的模块文档/章节；用于 QA 评测。
4. **模块推荐测试集（20 条）**
   - 客户自然语言需求 → 期望推荐模块；目前已有 40 条示例。
5. **Skill 测试用例**
   - `proteomics-diff-analysis`：2–3 组合成/脱敏 MS 表 + 分组文件 + 期望结果；
   - `result-reading`：10 条问题 + 期望引用；
   - 目前 `module-recommendation`（16 条）、`result-reading`（16 条）、`proteomics-diff-analysis`（6 条，使用 `data/evals/diff_test/` 合成 MS 表/分组夹具）均已能真实跑用例；可替换为真实脱敏 MS 表。

### P1（强烈建议）

6. **mode 里的示例/测试数据**
   - 各模块下已有 `Test` / `TestData` / `demo` / `example` 目录（例如 `diff_statistics/test`、`Druggability/protein_list.txt`、`Molecular_Dynamics/T1.md`、`WGCNA`、`transcript_cross/example`、`metabolite_cross/demo` 等）。
   - 需要你确认哪些可以脱敏后用于评测/演示；或者我基于字段格式生成合成数据。
7. **结果模板 / 报告字段说明**
   - 差异表、富集表、GSEA、CIBERSORT、PPI、分子分型、WGCNA、代谢组关联等输出表头与字段含义。
8. **平台操作 FAQ / 错误码**
   - 登录、选模块、上传、参数、任务失败、下载结果等；现有示例 FAQ 需要真实版校准。
9. **建库邮件字段标注（50–100 封）**
   - 给 qwen / DeepSeek 语义解析做字段级评测：项目号、物种、样本数、分组/重复、技术类型、修饰、加急、合并建库等。

### P2（可选）

10. **脱敏结果文件**（Excel/CSV + 字段含义）用于“上传结果 → 解读”演示。
11. **公开可用的数据**：若仓库公开，用 GEO/PRIDE 公开数据或合成数据替换公司数据。

## 三、数据使用边界

- `mode/` 是前公司专有算法库：README/示例/测试数据只放在本地 `data/corpus/` 或本地评测，**不要提交到公开 GitHub**。
- 公开仓库（`https://github.com/ssunsky/bioagent`）只保留示例/合成数据；真实客户问答、邮件、结果表需要脱敏并私有保存。
- 建议为每个模块建立「输入样例 + 输出样例 + 参数表 + 常见错误」四件套，既可用于知识库，也可用于 Skill 测试。
