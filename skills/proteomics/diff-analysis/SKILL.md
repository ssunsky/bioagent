---
name: proteomics-diff-analysis
description: Run differential analysis on proteomics MS intensity tables (group comparison, t-test/ANOVA, fold change, p-value/FDR, volcano/heatmap) and produce a validated result bundle. Use when the user asks to compare groups, filter differential proteins, or generate differential result tables/plots from an MS table.
---

# 蛋白组差异分析

## 何时使用

- 用户提供 MS 定量表 + 分组信息，要求找差异蛋白 / 差异修饰位点。
- 用户问 FC、p-value、FDR、CV 阈值怎么设。
- 需要输出差异统计表、火山图、热图、雷达图、报告摘要。

## 何时不用

- 只有序列或原始谱图、没有定量表 → 先做鉴定 / 定量。
- 单细胞数据 → 使用 `scrna` skill pack。
- 临床诊断、用药建议 → 拒绝，转专业医生 / 人工。

## 输入

### MS 表（必需）

至少包含：

| 列 | 说明 |
|---|---|
| `Protein accession` | 蛋白 / 位点唯一标识 |
| `Gene name` | 基因名（可选，用于出图标注） |
| 样本强度列 | 每个样本一列，数值型 |
| `Ratio` | 可选；没有则由样本强度计算 |
| `P value` / `FDR` | 可选；没有则重新计算 |

### 分组文件（必需）

```text
sample_id<TAB>group
g1_1<TAB>control
g1_2<TAB>control
g2_1<TAB>treatment
g2_2<TAB>treatment
```

### 技术类型（可选）

TMT、DIA、Label-free、PTM 等；用于选择归一化与缺失值策略。

## 参数

| 参数 | 默认 | 说明 |
|---|---|---|
| `fc` | 1.3 | 差异倍数阈值；可多个（如 1.3,1.5,2） |
| `p_value` | 0.05 | 显著性阈值 |
| `fdr` | 0.05 | 多重检验校正阈值 |
| `cv` | 0.1 | 变异系数阈值（QC） |
| `min_reps` | 3 | 每组最少重复数 |
| `missing_rate` | 0.5 | 单组缺失率上限 |
| `top_n` | 5 | 火山图 / 散点图标注数量 |

## 流程

1. **校验输入**：列名、样本数、分组一致性、重复数、缺失率。
2. **预处理**：log2 转换、缺失值过滤、按需归一化（中位数 / 分位数）。
3. **计算 FC**：组间均值比；保留原始与 log2 两列。
4. **统计检验**：两组用 t-test；多组用 ANOVA；按需做多重检验校正。
5. **筛选**：`|log2FC| >= log2(fc)` 且 `p <= p_value` 且 `FDR <= fdr`。
6. **出图**：火山图、热图、雷达图、散点图；标注 Top N。
7. **导出**：差异表、统计摘要、图、报告。

## 校验规则

- 每组重复数 < `min_reps` → 拒绝或强提示。
- 单组缺失率 > `missing_rate` → 警告并建议过滤。
- 分组文件中的样本必须都能在 MS 表中找到，反之亦然。
- 样本强度列必须为数值；出现 0 或负值时按缺失处理并记录。
- 不自动猜测分组；分组不明确时先问用户。

## 输出

```text
out/
├── diff_results.csv        # 蛋白/位点、FC、log2FC、p、FDR、Regulated Type
├── diff_summary.json       # 参数、组别、上下调数量
├── volcano.png
├── heatmap.png
├── qc_summary.json         # 缺失率、CV、重复数
└── report.md               # 方法、参数、结果摘要、注意事项
```

## 失败模式

| 现象 | 原因 | 处理 |
|---|---|---|
| 没有差异蛋白 | 阈值过严 / 重复太少 / 分组错误 | 检查分组与重复；建议放宽阈值并说明 |
| 火山图点很少 | 缺失值过滤过多 | 检查缺失率，改用更宽松策略 |
| 样本聚错组 | 样本标签错 / 批次效应 | 停止分析，要求核对分组 |
| FDR 全为 1 | 检验失败 / 样本量不足 | 检查数据完整性 |

## 示例

```bash
# 伪代码：实际实现用开源工具（pandas + scipy/statsmodels + matplotlib/plotly）
python -m skills.proteomics.diff_analysis \
  --input MS_identified_information.txt \
  --groups repeat_list.txt \
  --fc 1.5 --p 0.05 --fdr 0.05 \
  --out out/
```

## 评测

| 用例 | 输入 | 期望 |
|---|---|---|
| E1 | 两组各 3 重复，已知 20 个差异蛋白 | 检出 ≥18 个，方向正确 |
| E2 | 两组各 2 重复 | 拒绝或强提示重复不足 |
| E3 | 分组文件缺样本 | 报错并列出缺失样本 |
| E4 | 单组缺失率 80% | 警告并过滤 |
| E5 | 多组 ANOVA | 输出组间差异与聚类 |

## 安全与合规

- 不使用真实患者数据；示例用合成数据或公开数据集。
- 只做科研分析，不给出诊断或治疗建议。
- 不复制前公司专有算法库代码；用开源实现重建。
