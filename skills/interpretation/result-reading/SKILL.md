---
name: result-reading
description: Explain proteomics and PTM analysis results (differential table, volcano, heatmap, PCA, GSEA, enrichment, CIBERSORT) with citations to module docs and SOP; refuse when documentation does not cover. Use when a customer asks what a result means, how to read a table/plot, or why a result looks unexpected.
---

# 结果解读

## 何时使用

- 客户问「这个表 / 图怎么看」「这个参数是什么意思」。
- 客户问「为什么我的结果是这样」「差异蛋白很少 / 聚类分不开」。
- 技术支持需要给出有依据、可引用的解释。

## 何时不用

- 需要重新跑分析 → 转到分析 Agent / `proteomics-diff-analysis`。
- 需要医学诊断、用药建议 → 拒绝，建议咨询临床医生。
- 文档中没有的参数或阈值 → 不猜测，明确说「资料未覆盖」。

## 输入

| 输入 | 必需 | 说明 |
|---|---|---|
| 问题 | 是 | 客户原话 |
| 模块 / 分析类型 | 建议 | 如差异统计、GSEA、CIBERSORT、PCA |
| 结果表 / 图 | 可选 | 上传文件或粘贴字段 |
| 技术类型 | 可选 | TMT / DIA / Label-free / PTM |

## 知识来源（按优先级）

1. 对应模块的 README / 参数说明。
2. 标准分析与个性化分析 SOP。
3. 结果模板、报告样例、字段字典。
4. 平台操作手册、FAQ、错误码。
5. 公开的生信统计教材 / 官方文档（需注明来源）。

## 回答结构

```text
1. 直接结论（一句话）
2. 字段 / 图表含义（逐项解释）
3. 生物或统计解读（说明前提与边界）
4. 注意事项 / 常见误读
5. 依据（引用文档名 + 章节 / 参数）
```

## 引用规则

- 每个关键结论至少对应一条引用。
- 引用格式：`《文档名》· 章节 / 参数`。
- 引用内容与结论不一致时，以文档为准，并指出差异。
- 检索不到引用时，明确说「资料未覆盖」，给出转人工建议。

## 拒答规则

- 不编造阈值、默认值、数据库名称、统计方法。
- 不把相关性说成因果。
- 不给出诊断、治疗、用药建议。
- 不确定时先追问模块、技术类型、分组和结果文件。

## 常见问题要点

| 问题 | 回答要点 |
|---|---|
| 差异表 Ratio / P value | Ratio 是组间倍数；P value 是统计显著性；FDR 是多重检验校正后的 P |
| 火山图 | 横轴 log2FC，纵轴 -log10(p)；越靠上越显著，越靠两侧倍数越大 |
| 热图 | 行是蛋白/位点，列是样本；颜色是标准化后的相对丰度；聚类反映相似性 |
| PCA | 样本整体差异；分组重叠说明组间差异小或批次效应强 |
| GSEA NES | 正值表示通路在实验组富集，负值表示在对照组富集；需结合 FDR |
| CIBERSORT | 免疫细胞相对比例估计；受参考矩阵和输入数据影响，不宜过度解读 |
| 差异蛋白很少 | 检查分组、重复数、阈值、缺失率、批次效应 |

## 评测

- 20 条真实客户问题（脱敏）；
- 指标：引用正确率、答案正确率、幻觉率、拒答准确率；
- 每条问题标注应引用的文档与章节。

## 边界

- 本 Skill 只做「解释」，不执行分析。
- 需要跑数据时，调用 `proteomics-diff-analysis` 或对应模块。
- 涉及临床决策时，明确声明「仅供科研参考，不构成诊断」。
