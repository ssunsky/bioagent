window.__BIOAGENT_DATA__ = {
 "MODULES": [
  {
   "name": "pipeline_ident",
   "title": "定性分析流程",
   "category": "初分析",
   "description": "蛋白/修饰位点定性分析流程",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "MS 下机数据"
   ],
   "outputs": [
    "鉴定表",
    "蛋白列表"
   ],
   "keywords": [
    "定性",
    "ident",
    "鉴定流程",
    "定性分析"
   ],
   "title_en": "Qualitative analysis pipeline",
   "desc_en": "Protein / PTM identification pipeline",
   "category_en": "Pre-analysis"
  },
  {
   "name": "pipeline_quant",
   "title": "定量分析流程",
   "category": "初分析",
   "description": "蛋白/修饰位点定量分析流程（含简易/完整报告）",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "MS 下机数据/定量表",
    "config"
   ],
   "outputs": [
    "定量表",
    "分析报告"
   ],
   "keywords": [
    "定量",
    "quant",
    "定量流程"
   ],
   "title_en": "Quantitative analysis pipeline",
   "desc_en": "Protein / PTM quantification with simple or full reports",
   "category_en": "Pre-analysis"
  },
  {
   "name": "pre_Rplot",
   "title": "初分析图表",
   "category": "初分析",
   "description": "初分析阶段质控/鉴定图表",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "初分析结果"
   ],
   "outputs": [
    "质控图",
    "鉴定图"
   ],
   "keywords": [
    "初分析图",
    "质控图",
    "pre_Rplot"
   ],
   "title_en": "Pre-analysis plots",
   "desc_en": "QC and identification plots for pre-analysis",
   "category_en": "Pre-analysis"
  },
  {
   "name": "pre_analysis",
   "title": "初分析",
   "category": "初分析",
   "description": "下机数据质控、鉴定与定量基础结果",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组",
    "单细胞"
   ],
   "inputs": [
    "MS 下机数据",
    "样本分组"
   ],
   "outputs": [
    "QC 报告",
    "鉴定/定量表"
   ],
   "keywords": [
    "初分析",
    "质控",
    "鉴定",
    "定量",
    "QC",
    "下机数据"
   ],
   "title_en": "Pre-analysis",
   "desc_en": "QC, identification and quantification basics from raw MS data",
   "category_en": "Pre-analysis"
  },
  {
   "name": "PPI",
   "title": "蛋白互作网络",
   "category": "标准分析",
   "description": "蛋白互作网络分析；支持鉴定蛋白、差异蛋白、自定义列表",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "蛋白列表 / 差异表",
    "注释库"
   ],
   "outputs": [
    "PPI 网络图",
    "hub 蛋白表"
   ],
   "keywords": [
    "PPI",
    "互作",
    "蛋白互作",
    "网络",
    "hub",
    "string"
   ],
   "title_en": "Protein-protein interaction network",
   "desc_en": "PPI network for identified, differential or custom protein lists",
   "category_en": "Standard analysis"
  },
  {
   "name": "Q_classification",
   "title": "定量质量分类",
   "category": "标准分析",
   "description": "按 Ratio/P/CV 等对定量结果做 Q 分类与质控",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM"
   ],
   "inputs": [
    "MS 表",
    "重复分组"
   ],
   "outputs": [
    "Q 分类结果",
    "质控图"
   ],
   "keywords": [
    "Q 分类",
    "定量质量",
    "QC",
    "重复"
   ],
   "title_en": "Quantification quality classification",
   "desc_en": "Q-classification and QC of quantification by Ratio / P / CV",
   "category_en": "Standard analysis"
  },
  {
   "name": "diff_statistics",
   "title": "差异统计",
   "category": "标准分析",
   "description": "差异统计：FC、P value、FDR、火山图、热图、聚类",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "MS 定量表",
    "分组文件"
   ],
   "outputs": [
    "差异表",
    "火山图",
    "热图",
    "统计摘要"
   ],
   "keywords": [
    "差异",
    "差异蛋白",
    "FC",
    "fold change",
    "P value",
    "FDR",
    "火山图",
    "热图",
    "比较"
   ],
   "title_en": "Differential statistics",
   "desc_en": "FC, P value, FDR, volcano plot, heatmap and clustering",
   "category_en": "Standard analysis"
  },
  {
   "name": "functional_annotation",
   "title": "功能注释",
   "category": "标准分析",
   "description": "GO、KEGG、COG、Subcellular、Domain、Reactome、TF、WikiPathways 等功能注释",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "蛋白列表 / MS 表",
    "注释库"
   ],
   "outputs": [
    "注释表",
    "注释统计"
   ],
   "keywords": [
    "功能注释",
    "GO",
    "KEGG",
    "COG",
    "Reactome",
    "亚细胞",
    "domain",
    "注释"
   ],
   "title_en": "Functional annotation",
   "desc_en": "GO, KEGG, COG, Subcellular, Domain, Reactome, TF, WikiPathways annotation",
   "category_en": "Standard analysis"
  },
  {
   "name": "functional_classification",
   "title": "功能分类",
   "category": "标准分析",
   "description": "功能分类统计与图表",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "注释表"
   ],
   "outputs": [
    "分类统计表",
    "分类图"
   ],
   "keywords": [
    "功能分类",
    "分类",
    "COG",
    "GO 分类",
    "统计图"
   ],
   "title_en": "Functional classification",
   "desc_en": "Functional classification statistics and charts",
   "category_en": "Standard analysis"
  },
  {
   "name": "repeat_analysis",
   "title": "重复序列分析",
   "category": "标准分析",
   "description": "重复序列 / 低复杂度区域分析",
   "tech_types": [
    "蛋白组",
    "宏蛋白组"
   ],
   "inputs": [
    "蛋白序列 / 鉴定表"
   ],
   "outputs": [
    "重复序列统计",
    "结果表"
   ],
   "keywords": [
    "重复序列",
    "低复杂度",
    "repeat",
    "repeat_analysis"
   ],
   "title_en": "Repeat sequence analysis",
   "desc_en": "Repeat / low-complexity region analysis",
   "category_en": "Standard analysis"
  },
  {
   "name": "std_Rplot",
   "title": "标准分析图表",
   "category": "标准分析",
   "description": "标准分析报告图表（LQPe、Mfuzz、ssGSEA、STY、tissue 等）",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "标准分析结果"
   ],
   "outputs": [
    "标准报告图表"
   ],
   "keywords": [
    "标准图",
    "报告图",
    "LQPe",
    "Mfuzz",
    "ssGSEA",
    "STY",
    "tissue"
   ],
   "title_en": "Standard analysis plots",
   "desc_en": "Standard report plots (LQPe, Mfuzz, ssGSEA, STY, tissue, etc.)",
   "category_en": "Standard analysis"
  },
  {
   "name": "CIBERSORT",
   "title": "CIBERSORT 免疫浸润",
   "category": "个性化",
   "description": "免疫细胞相对比例估计",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "转录组"
   ],
   "inputs": [
    "表达矩阵",
    "参考矩阵 LM22"
   ],
   "outputs": [
    "免疫细胞比例表",
    "堆叠图"
   ],
   "keywords": [
    "CIBERSORT",
    "免疫浸润",
    "免疫细胞",
    "LM22",
    "浸润"
   ],
   "title_en": "CIBERSORT immune infiltration",
   "desc_en": "Estimate relative immune cell proportions",
   "category_en": "Personalized"
  },
  {
   "name": "Correlation_Circos",
   "title": "相关性 Circos 图",
   "category": "个性化",
   "description": "相关性矩阵的 Circos 环状图",
   "tech_types": [
    "转录组",
    "蛋白组",
    "代谢组",
    "多组学"
   ],
   "inputs": [
    "定量表/相关性矩阵"
   ],
   "outputs": [
    "Circos 图",
    "相关性表"
   ],
   "keywords": [
    "相关性",
    "circos",
    "环状图"
   ],
   "title_en": "Correlation Circos plot",
   "desc_en": "Circos plot of correlation matrices",
   "category_en": "Personalized"
  },
  {
   "name": "Druggability",
   "title": "蛋白可药性分析",
   "category": "个性化",
   "description": "评估蛋白的可药性/靶点潜力",
   "tech_types": [
    "蛋白组",
    "修饰组"
   ],
   "inputs": [
    "蛋白列表（UniProt ID、Description、GENE）"
   ],
   "outputs": [
    "可药性 report.html",
    "打分表"
   ],
   "keywords": [
    "可药性",
    "druggability",
    "靶点",
    "药物"
   ],
   "title_en": "Protein druggability",
   "desc_en": "Assess druggability / target potential of proteins",
   "category_en": "Personalized"
  },
  {
   "name": "Enrich",
   "title": "富集分析",
   "category": "个性化",
   "description": "GO / KEGG / Reactome 等富集分析与气泡图",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组"
   ],
   "inputs": [
    "差异表 / 蛋白列表",
    "注释库",
    "背景"
   ],
   "outputs": [
    "富集表",
    "气泡图",
    "柱状图"
   ],
   "keywords": [
    "富集",
    "enrich",
    "GO",
    "KEGG",
    "Reactome",
    "通路",
    "pathway",
    "气泡图"
   ],
   "title_en": "Enrichment analysis",
   "desc_en": "GO / KEGG / Reactome enrichment and bubble plots",
   "category_en": "Personalized"
  },
  {
   "name": "GSEA",
   "title": "GSEA",
   "category": "个性化",
   "description": "基因集富集分析：NES、FDR、leading edge",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "转录组"
   ],
   "inputs": [
    "表达/定量矩阵",
    "分组文件",
    "基因集"
   ],
   "outputs": [
    "GSEA 表",
    "富集曲线",
    "NES/FDR"
   ],
   "keywords": [
    "GSEA",
    "基因集",
    "NES",
    "leading edge",
    "通路富集",
    "富集分数"
   ],
   "title_en": "GSEA",
   "desc_en": "Gene set enrichment analysis: NES, FDR, leading edge",
   "category_en": "Personalized"
  },
  {
   "name": "GroupFileConvert",
   "title": "分组文件转换",
   "category": "个性化",
   "description": "样本表与分组信息转换为 repeat_list / group 文件",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "宏蛋白组",
    "转录组"
   ],
   "inputs": [
    "样本表",
    "分组信息"
   ],
   "outputs": [
    "group / repeat_list 文件"
   ],
   "keywords": [
    "分组文件",
    "group",
    "repeat_list",
    "转换"
   ],
   "title_en": "Group file conversion",
   "desc_en": "Convert sample / group tables to repeat_list or group files",
   "category_en": "Personalized"
  },
  {
   "name": "GseaVis",
   "title": "GSEA 可视化",
   "category": "个性化",
   "description": "GSEA 结果可视化",
   "tech_types": [
    "转录组",
    "蛋白组"
   ],
   "inputs": [
    "GSEA 结果"
   ],
   "outputs": [
    "GSEA 图"
   ],
   "keywords": [
    "GSEA 图",
    "可视化",
    "GseaVis"
   ],
   "title_en": "GSEA visualization",
   "desc_en": "Visualize GSEA results",
   "category_en": "Personalized"
  },
  {
   "name": "Humanbase",
   "title": "组织/功能网络",
   "category": "个性化",
   "description": "基于 HumanBase 的组织/功能网络分析",
   "tech_types": [
    "转录组",
    "蛋白组"
   ],
   "inputs": [
    "基因/蛋白列表"
   ],
   "outputs": [
    "网络",
    "功能富集结果"
   ],
   "keywords": [
    "Humanbase",
    "组织网络",
    "功能网络"
   ],
   "title_en": "Tissue / functional network",
   "desc_en": "HumanBase-based tissue and functional network analysis",
   "category_en": "Personalized"
  },
  {
   "name": "Kinase_Analysis",
   "title": "激酶活性分析",
   "category": "个性化",
   "description": "基于 iGPS/GPS 与 KSEA/GSEA 的激酶活性与底物分析",
   "tech_types": [
    "PTM",
    "修饰组",
    "蛋白组"
   ],
   "inputs": [
    "MS 表（含 Ratio）",
    "分组文件",
    "激酶注释/序列"
   ],
   "outputs": [
    "激酶活性表",
    "热图",
    "富集结果"
   ],
   "keywords": [
    "激酶",
    "kinase",
    "KSEA",
    "iGPS",
    "磷酸化"
   ],
   "title_en": "Kinase activity analysis",
   "desc_en": "Kinase activity and substrate analysis via iGPS/GPS and KSEA/GSEA",
   "category_en": "Personalized"
  },
  {
   "name": "MachineLearning",
   "title": "机器学习建模",
   "category": "个性化",
   "description": "特征筛选与机器学习建模/验证",
   "tech_types": [
    "蛋白组",
    "修饰组",
    "转录组",
    "临床队列"
   ],
   "inputs": [
    "定量/临床表",
    "分组/标签",
    "独立验证集（可选）"
   ],
   "outputs": [
    "模型",
    "ROC",
    "特征重要性",
    "报告"
   ],
   "keywords": [
    "机器学习",
    "建模",
    "分类",
    "特征筛选",
    "ROC",
    "xgboost"
   ],
   "title_en": "Machine learning modeling",
   "desc_en": "Feature selection, modeling and validation",
   "category_en": "Personalized"
  },
  {
   "name": "MapMan",
   "title": "MapMan 通路可视化",
   "category": "个性化",
   "description": "MapMan 通路注释与可视化",
   "tech_types": [
    "转录组",
    "蛋白组",
    "代谢组"
   ],
   "inputs": [
    "差异表/注释"
   ],
   "outputs": [
    "MapMan 通路图"
   ],
   "keywords": [
    "MapMan",
    "通路可视化",
    "通路"
   ],
   "title_en": "MapMan pathway visualization",
   "desc_en": "MapMan pathway annotation and visualization",
   "category_en": "Personalized"
  },
  {
   "name": "Molecular_Dynamics",
   "title": "分子动力学模拟",
   "category": "个性化",
   "description": "蛋白修饰结构建模与 GROMACS 分子动力学模拟",
   "tech_types": [
    "蛋白组",
    "PTM"
   ],
   "inputs": [
    "蛋白 PDB",
    "修饰位点"
   ],
   "outputs": [
    "RMSD/RMSF/Rg/SASA",
    "3D 自由能",
    "报告"
   ],
   "keywords": [
    "分子动力学",
    "MD",
    "GROMACS",
    "RMSD",
    "分子对接"
   ],
   "title_en": "Molecular dynamics simulation",
   "desc_en": "Modified structure modeling and GROMACS MD simulation",
   "category_en": "Personalized"
  },
  {
   "name": "Molecular_Subtype",
   "title": "分子分型",
   "category": "个性化",
   "description": "基于一致性聚类/NMF 的分子分型",
   "tech_types": [
    "蛋白组",
    "修饰组",
    "转录组"
   ],
   "inputs": [
    "MS 表",
    "repeat_list",
    "分组"
   ],
   "outputs": [
    "分型报告",
    "亚型",
    "差异结果"
   ],
   "keywords": [
    "分子分型",
    "亚型",
    "聚类",
    "consensus",
    "NMF"
   ],
   "title_en": "Molecular subtype",
   "desc_en": "Molecular subtyping via consensus clustering / NMF",
   "category_en": "Personalized"
  },
  {
   "name": "Molecular_Subtype_CCP",
   "title": "循环查找最优分型",
   "category": "个性化",
   "description": "基于临床特征循环查找最优分型",
   "tech_types": [
    "蛋白组",
    "转录组",
    "临床队列"
   ],
   "inputs": [
    "分型结果",
    "临床特征"
   ],
   "outputs": [
    "最优分型结果"
   ],
   "keywords": [
    "最优分型",
    "循环",
    "临床特征",
    "CCP"
   ],
   "title_en": "Optimal subtype search",
   "desc_en": "Iterative search for the optimal subtype using clinical features",
   "category_en": "Personalized"
  },
  {
   "name": "MultiOmicsViz",
   "title": "多组学可视化",
   "category": "个性化",
   "description": "多组学结果整合可视化",
   "tech_types": [
    "多组学"
   ],
   "inputs": [
    "多组学结果"
   ],
   "outputs": [
    "整合图"
   ],
   "keywords": [
    "多组学",
    "可视化",
    "MultiOmics"
   ],
   "title_en": "Multi-omics visualization",
   "desc_en": "Integrated visualization of multi-omics results",
   "category_en": "Personalized"
  },
  {
   "name": "Overlap_Analysis",
   "title": "集合重叠分析",
   "category": "个性化",
   "description": "多集合 Venn / UpSetR 重叠分析",
   "tech_types": [
    "蛋白组",
    "转录组",
    "代谢组"
   ],
   "inputs": [
    "多个基因/蛋白列表"
   ],
   "outputs": [
    "Venn/UpSet 图",
    "交集表"
   ],
   "keywords": [
    "Venn",
    "UpSet",
    "交集",
    "重叠",
    "overlap"
   ],
   "title_en": "Set overlap analysis",
   "desc_en": "Multi-set Venn / UpSetR overlap analysis",
   "category_en": "Personalized"
  },
  {
   "name": "PTMdrugs",
   "title": "修饰药物/靶点",
   "category": "个性化",
   "description": "修饰相关药物 / 靶点分析",
   "tech_types": [
    "PTM",
    "修饰组"
   ],
   "inputs": [
    "修饰位点表"
   ],
   "outputs": [
    "药物/靶点表",
    "网络图"
   ],
   "keywords": [
    "修饰",
    "药物",
    "靶点",
    "PTMdrugs",
    "激酶"
   ],
   "title_en": "PTM drugs / targets",
   "desc_en": "Drug and target analysis for PTM sites",
   "category_en": "Personalized"
  },
  {
   "name": "PTR",
   "title": "蛋白-转录组关联（PTR）",
   "category": "个性化",
   "description": "蛋白组与转录组定量/差异关联分析",
   "tech_types": [
    "蛋白组",
    "转录组"
   ],
   "inputs": [
    "蛋白定量表",
    "转录组定量表",
    "分组",
    "注释"
   ],
   "outputs": [
    "PTR 结果",
    "散点图",
    "富集结果"
   ],
   "keywords": [
    "PTR",
    "转录组",
    "蛋白转录组关联",
    "多组学"
   ],
   "title_en": "Protein-transcriptome association (PTR)",
   "desc_en": "Quantitative / differential association between proteome and transcriptome",
   "category_en": "Personalized"
  },
  {
   "name": "Secreted",
   "title": "分泌蛋白分析",
   "category": "个性化",
   "description": "分泌蛋白/信号肽分析与注释",
   "tech_types": [
    "蛋白组",
    "转录组"
   ],
   "inputs": [
    "注释表",
    "分组"
   ],
   "outputs": [
    "分泌蛋白列表",
    "图"
   ],
   "keywords": [
    "分泌蛋白",
    "secreted",
    "信号肽"
   ],
   "title_en": "Secreted protein analysis",
   "desc_en": "Secreted protein / signal peptide analysis and annotation",
   "category_en": "Personalized"
  },
  {
   "name": "StatisticalTest",
   "title": "统计检验",
   "category": "个性化",
   "description": "t-test / Mann-Whitney U 计算 Ratio、P value、CV",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "转录组"
   ],
   "inputs": [
    "MS 表",
    "分组"
   ],
   "outputs": [
    "Ratio/P/CV 结果表"
   ],
   "keywords": [
    "统计检验",
    "ttest",
    "utest",
    "P value",
    "CV"
   ],
   "title_en": "Statistical testing",
   "desc_en": "Ratio, P value and CV via t-test / Mann-Whitney U",
   "category_en": "Personalized"
  },
  {
   "name": "TF_Activity",
   "title": "转录因子活性",
   "category": "个性化",
   "description": "转录因子活性分析",
   "tech_types": [
    "转录组",
    "蛋白组",
    "修饰组"
   ],
   "inputs": [
    "表达/定量表",
    "TF 参考"
   ],
   "outputs": [
    "TF 活性表",
    "热图"
   ],
   "keywords": [
    "TF",
    "转录因子",
    "活性",
    "TF_Activity"
   ],
   "title_en": "Transcription factor activity",
   "desc_en": "Transcription factor activity analysis",
   "category_en": "Personalized"
  },
  {
   "name": "TF_Analysis",
   "title": "转录因子调控分析",
   "category": "个性化",
   "description": "转录因子-靶基因调控分析与网络",
   "tech_types": [
    "转录组",
    "蛋白组",
    "修饰组"
   ],
   "inputs": [
    "表达/定量表",
    "TF 注释/靶基因"
   ],
   "outputs": [
    "TF 调控网络",
    "结果表"
   ],
   "keywords": [
    "TF_Analysis",
    "TF 调控",
    "转录因子",
    "调控",
    "靶基因",
    "调控网络"
   ],
   "title_en": "TF regulatory analysis",
   "desc_en": "TF-target regulatory analysis and network",
   "category_en": "Personalized"
  },
  {
   "name": "TPP",
   "title": "热蛋白组分析",
   "category": "个性化",
   "description": "热蛋白组分析（TPP）",
   "tech_types": [
    "TPP",
    "蛋白组"
   ],
   "inputs": [
    "热蛋白组数据",
    "分组"
   ],
   "outputs": [
    "TPP 结果表",
    "曲线图"
   ],
   "keywords": [
    "TPP",
    "热蛋白组",
    "thermal",
    "熔解曲线"
   ],
   "title_en": "Thermal proteome profiling",
   "desc_en": "Thermal proteome profiling (TPP) analysis",
   "category_en": "Personalized"
  },
  {
   "name": "Unsupervised_Clustering",
   "title": "无监督聚类",
   "category": "个性化",
   "description": "对样本/特征做无监督聚类与热图",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "转录组"
   ],
   "inputs": [
    "定量矩阵"
   ],
   "outputs": [
    "聚类结果",
    "热图"
   ],
   "keywords": [
    "无监督聚类",
    "聚类",
    "热图"
   ],
   "title_en": "Unsupervised clustering",
   "desc_en": "Unsupervised clustering and heatmap for samples / features",
   "category_en": "Personalized"
  },
  {
   "name": "WGCNA",
   "title": "加权共表达网络",
   "category": "个性化",
   "description": "WGCNA 共表达网络与模块分析",
   "tech_types": [
    "蛋白组",
    "转录组"
   ],
   "inputs": [
    "表达/定量表",
    "临床特征表",
    "注释"
   ],
   "outputs": [
    "模块",
    "网络",
    "报告"
   ],
   "keywords": [
    "WGCNA",
    "共表达",
    "模块",
    "网络"
   ],
   "title_en": "WGCNA co-expression network",
   "desc_en": "WGCNA co-expression network and module analysis",
   "category_en": "Personalized"
  },
  {
   "name": "causalPath",
   "title": "因果通路分析",
   "category": "个性化",
   "description": "基于先验的因果通路/调控分析",
   "tech_types": [
    "转录组",
    "蛋白组",
    "修饰组"
   ],
   "inputs": [
    "差异表",
    "通路/先验"
   ],
   "outputs": [
    "因果通路图",
    "结果表"
   ],
   "keywords": [
    "因果",
    "通路",
    "causal",
    "causalPath"
   ],
   "title_en": "Causal pathway analysis",
   "desc_en": "Prior-based causal pathway / regulatory analysis",
   "category_en": "Personalized"
  },
  {
   "name": "conserved",
   "title": "修饰位点保守性",
   "category": "个性化",
   "description": "修饰位点保守性分析",
   "tech_types": [
    "PTM",
    "修饰组"
   ],
   "inputs": [
    "修饰位点表",
    "序列/注释"
   ],
   "outputs": [
    "保守性结果",
    "图"
   ],
   "keywords": [
    "保守性",
    "conserved",
    "修饰位点"
   ],
   "title_en": "PTM site conservation",
   "desc_en": "Conservation analysis of modification sites",
   "category_en": "Personalized"
  },
  {
   "name": "diff_test",
   "title": "自定义差异检验",
   "category": "个性化",
   "description": "对两组/多组做自定义统计检验（t 检验/非参）",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "转录组"
   ],
   "inputs": [
    "定量表",
    "分组文件"
   ],
   "outputs": [
    "差异结果表"
   ],
   "keywords": [
    "差异检验",
    "t 检验",
    "非参",
    "diff_test"
   ],
   "title_en": "Custom differential test",
   "desc_en": "Custom statistical tests (t-test / non-parametric) for two or more groups",
   "category_en": "Personalized"
  },
  {
   "name": "drawProteins",
   "title": "蛋白结构域绘图",
   "category": "个性化",
   "description": "蛋白结构域与修饰位点绘图",
   "tech_types": [
    "蛋白组",
    "PTM"
   ],
   "inputs": [
    "蛋白 ID/注释"
   ],
   "outputs": [
    "结构域图"
   ],
   "keywords": [
    "结构域",
    "蛋白图",
    "drawProteins"
   ],
   "title_en": "Protein domain drawing",
   "desc_en": "Plot protein domains and modification sites",
   "category_en": "Personalized"
  },
  {
   "name": "icelogo",
   "title": "序列 logo / motif 分析",
   "category": "个性化",
   "description": "修饰位点周围序列 motif 的 iceLogo 分析",
   "tech_types": [
    "PTM",
    "修饰组"
   ],
   "inputs": [
    "修饰位点序列"
   ],
   "outputs": [
    "iceLogo 图",
    "motif 结果"
   ],
   "keywords": [
    "motif",
    "logo",
    "icelogo",
    "序列"
   ],
   "title_en": "Sequence logo / motif analysis",
   "desc_en": "iceLogo motif analysis around modification sites",
   "category_en": "Personalized"
  },
  {
   "name": "imputation",
   "title": "缺失值填充",
   "category": "个性化",
   "description": "缺失值评估与多种填充策略",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "转录组",
    "代谢组"
   ],
   "inputs": [
    "定量矩阵",
    "缺失率参数"
   ],
   "outputs": [
    "填充后矩阵",
    "评估报告"
   ],
   "keywords": [
    "缺失值",
    "填充",
    "imputation",
    "补值"
   ],
   "title_en": "Missing value imputation",
   "desc_en": "Missing value assessment and multiple imputation strategies",
   "category_en": "Personalized"
  },
  {
   "name": "metabolite_cross",
   "title": "蛋白-代谢组关联",
   "category": "个性化",
   "description": "蛋白组与代谢组的关联分析、KEGG 注释与相关性网络",
   "tech_types": [
    "蛋白组",
    "代谢组"
   ],
   "inputs": [
    "蛋白 MS 表",
    "代谢组定量表",
    "样本分组",
    "KEGG 注释"
   ],
   "outputs": [
    "关联网络",
    "通路表",
    "图"
   ],
   "keywords": [
    "代谢组",
    "关联",
    "蛋白代谢",
    "KEGG",
    "多组学"
   ],
   "title_en": "Protein-metabolome association",
   "desc_en": "Association analysis, KEGG annotation and correlation network",
   "category_en": "Personalized"
  },
  {
   "name": "pairedT",
   "title": "配对检验",
   "category": "个性化",
   "description": "配对样本 t 检验",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "转录组"
   ],
   "inputs": [
    "配对样本定量表"
   ],
   "outputs": [
    "配对检验结果表"
   ],
   "keywords": [
    "配对",
    "paired t",
    "配对检验"
   ],
   "title_en": "Paired t-test",
   "desc_en": "Paired-sample t-test",
   "category_en": "Personalized"
  },
  {
   "name": "secondary_structure",
   "title": "二级结构预测",
   "category": "个性化",
   "description": "修饰位点二级结构预测",
   "tech_types": [
    "PTM",
    "修饰组"
   ],
   "inputs": [
    "修饰位点",
    "序列/结构"
   ],
   "outputs": [
    "二级结构结果"
   ],
   "keywords": [
    "二级结构",
    "secondary structure",
    "修饰位点"
   ],
   "title_en": "Secondary structure prediction",
   "desc_en": "Secondary structure prediction for modification sites",
   "category_en": "Personalized"
  },
  {
   "name": "secondary_structure_boxplot",
   "title": "二级结构箱线图",
   "category": "个性化",
   "description": "二级结构结果箱线图",
   "tech_types": [
    "PTM",
    "修饰组"
   ],
   "inputs": [
    "二级结构结果"
   ],
   "outputs": [
    "箱线图"
   ],
   "keywords": [
    "二级结构",
    "箱线图"
   ],
   "title_en": "Secondary structure boxplot",
   "desc_en": "Boxplot of secondary structure results",
   "category_en": "Personalized"
  },
  {
   "name": "ssGSEA",
   "title": "ssGSEA",
   "category": "个性化",
   "description": "单样本基因集富集分析",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "转录组"
   ],
   "inputs": [
    "表达/定量矩阵",
    "基因集"
   ],
   "outputs": [
    "ssGSEA 得分表",
    "热图"
   ],
   "keywords": [
    "ssGSEA",
    "单样本",
    "基因集",
    "富集得分"
   ],
   "title_en": "ssGSEA",
   "desc_en": "Single-sample gene set enrichment analysis",
   "category_en": "Personalized"
  },
  {
   "name": "survival",
   "title": "生存分析",
   "category": "个性化",
   "description": "生存分析：KM 曲线、Cox 等",
   "tech_types": [
    "临床队列",
    "转录组",
    "蛋白组"
   ],
   "inputs": [
    "表达/定量表",
    "临床随访表"
   ],
   "outputs": [
    "KM 曲线",
    "Cox 结果表",
    "森林图"
   ],
   "keywords": [
    "生存",
    "survival",
    "KM",
    "Cox",
    "预后",
    "随访"
   ],
   "title_en": "Survival analysis",
   "desc_en": "Kaplan-Meier, Cox and related survival analysis",
   "category_en": "Personalized"
  },
  {
   "name": "three_line_table",
   "title": "三线表生成",
   "category": "个性化",
   "description": "将结果表生成规范三线表文档",
   "tech_types": [
    "通用"
   ],
   "inputs": [
    "结果表"
   ],
   "outputs": [
    "三线表文档"
   ],
   "keywords": [
    "三线表",
    "表格",
    "docx"
   ],
   "title_en": "Three-line table",
   "desc_en": "Generate a standard three-line table document from result tables",
   "category_en": "Personalized"
  },
  {
   "name": "transcript_cross",
   "title": "转录组-蛋白组关联",
   "category": "个性化",
   "description": "蛋白组与转录组定量/差异相关性关联分析",
   "tech_types": [
    "蛋白组",
    "转录组"
   ],
   "inputs": [
    "蛋白表",
    "转录组表",
    "分组",
    "注释"
   ],
   "outputs": [
    "相关性结果",
    "热图",
    "图"
   ],
   "keywords": [
    "转录组",
    "关联",
    "相关性",
    "transcript"
   ],
   "title_en": "Transcriptome-proteome association",
   "desc_en": "Quantitative / differential correlation between proteome and transcriptome",
   "category_en": "Personalized"
  },
  {
   "name": "transmeta_cross",
   "title": "转录组-代谢组关联",
   "category": "个性化",
   "description": "转录组与代谢组关联分析",
   "tech_types": [
    "转录组",
    "代谢组"
   ],
   "inputs": [
    "转录组表",
    "代谢组表",
    "分组"
   ],
   "outputs": [
    "关联结果",
    "图"
   ],
   "keywords": [
    "转录组代谢组",
    "关联",
    "多组学",
    "转录组",
    "代谢组",
    "转录组代谢组关联"
   ],
   "title_en": "Transcriptome-metabolome association",
   "desc_en": "Association analysis between transcriptome and metabolome",
   "category_en": "Personalized"
  },
  {
   "name": "volcano_plot",
   "title": "火山图绘制",
   "category": "个性化",
   "description": "根据差异结果绘制火山图",
   "tech_types": [
    "TMT",
    "DIA",
    "Label-free",
    "PTM",
    "转录组"
   ],
   "inputs": [
    "差异表/结果"
   ],
   "outputs": [
    "火山图"
   ],
   "keywords": [
    "火山图",
    "volcano",
    "火山图绘制"
   ],
   "title_en": "Volcano plot",
   "desc_en": "Draw volcano plots from differential results",
   "category_en": "Personalized"
  }
 ],
 "SKILLS": [
  {
   "name": "proteomics-diff-analysis",
   "title": "蛋白组差异分析",
   "domain": "proteomics",
   "version": "0.1.0",
   "status": "ready",
   "description": "对 MS 定量表做差异统计：校验输入、FC、p/FDR、火山图/热图，输出结果包。",
   "inputs": [
    "MS 定量表",
    "分组文件"
   ],
   "outputs": [
    "差异表",
    "火山图",
    "热图",
    "报告"
   ],
   "tests": [
    {
     "name": "E1 两组各3重复",
     "type": "diff",
     "ms": "ms_valid.tsv",
     "repeat": "repeat_valid.txt",
     "group_a": "Control",
     "group_b": "Treat",
     "expect": {
      "ok": true,
      "min_up": 10,
      "min_down": 10
     }
    },
    {
     "name": "E2 两组各2重复",
     "type": "diff",
     "ms": "ms_valid.tsv",
     "repeat": "repeat_2reps.txt",
     "group_a": "Control",
     "group_b": "Treat",
     "expect": {
      "ok": false,
      "error": "INSUFFICIENT_REPLICATES"
     }
    },
    {
     "name": "E3 分组文件缺样本",
     "type": "diff",
     "ms": "ms_valid.tsv",
     "repeat": "repeat_missing.txt",
     "group_a": "Control",
     "group_b": "Treat",
     "expect": {
      "ok": false,
      "error": "MISSING_SAMPLES",
      "missing": "GHOST1"
     }
    },
    {
     "name": "E4 FC=5.0 严格阈值",
     "type": "diff",
     "ms": "ms_valid.tsv",
     "repeat": "repeat_valid.txt",
     "group_a": "Control",
     "group_b": "Treat",
     "fc": 5.0,
     "expect": {
      "ok": true,
      "max_up": 0,
      "max_down": 0
     }
    },
    {
     "name": "E5 单组缺失率 80%+",
     "type": "diff",
     "ms": "ms_missing_high.tsv",
     "repeat": "repeat_valid.txt",
     "group_a": "Control",
     "group_b": "Treat",
     "expect": {
      "ok": true,
      "min_filtered_missing": 15
     }
    },
    {
     "name": "E6 分组不存在",
     "type": "diff",
     "ms": "ms_valid.tsv",
     "repeat": "repeat_valid.txt",
     "group_a": "Control",
     "group_b": "NoSuchGroup",
     "expect": {
      "ok": false,
      "error": "GROUP_NOT_FOUND"
     }
    }
   ],
   "title_en": "Proteomics differential analysis",
   "desc_en": "Differential statistics on MS tables: input validation, FC, p/FDR, volcano/heatmap and a validated result bundle."
  },
  {
   "name": "result-reading",
   "title": "结果解读",
   "domain": "interpretation",
   "version": "0.1.0",
   "status": "ready",
   "description": "解释结果表/图/参数含义，带文档引用；文档未覆盖时拒答并建议转人工。",
   "inputs": [
    "问题",
    "结果表/图（可选）"
   ],
   "outputs": [
    "带引用的解释"
   ],
   "tests": [
    {
     "name": "R1 差异表 Ratio/P 值",
     "query": "差异蛋白表里的 Ratio 和 P value 怎么用？",
     "expected_section": "差异蛋白表"
    },
    {
     "name": "R2 GSEA NES 为负",
     "query": "GSEA 结果里 NES 为负说明什么？",
     "expected_section": "GSEA"
    },
    {
     "name": "R3 CIBERSORT 解读",
     "query": "CIBERSORT 的结果怎么解读？",
     "expected_section": "CIBERSORT"
    },
    {
     "name": "R4 PCA 分不开",
     "query": "PCA 图上样本分不开可能是什么原因？",
     "expected_section": "PCA"
    },
    {
     "name": "R5 Druggability 可药性",
     "query": "Druggability 可药性结果怎么看？",
     "expected_section": "Druggability"
    },
    {
     "name": "R6 激酶活性",
     "query": "激酶活性结果怎么解读？",
     "expected_section": "Kinase_Analysis"
    },
    {
     "name": "R7 分子动力学 RMSD/RMSF",
     "query": "分子动力学 RMSD 和 RMSF 怎么解释？",
     "expected_section": "Molecular_Dynamics"
    },
    {
     "name": "R8 WGCNA 模块相关性",
     "query": "WGCNA 模块和临床特征相关性怎么看？",
     "expected_section": "WGCNA"
    },
    {
     "name": "R9 分子分型 K 选择",
     "query": "分子分型结果怎么选 K？",
     "expected_section": "Molecular_Subtype 分子分型"
    },
    {
     "name": "R10 PTR 结果",
     "query": "PTR 结果怎么解读？",
     "expected_section": "PTR"
    },
    {
     "name": "R11 缺失值填充",
     "query": "缺失值填充结果怎么评估？",
     "expected_section": "imputation"
    },
    {
     "name": "R12 热蛋白组 TPP",
     "query": "热蛋白组 TPP 结果怎么解读？",
     "expected_section": "TPP"
    },
    {
     "name": "R13 机器学习 ROC/特征重要性",
     "query": "机器学习 ROC 和特征重要性怎么看？",
     "expected_section": "MachineLearning"
    },
    {
     "name": "R14 蛋白-代谢组关联",
     "query": "代谢组和蛋白组关联分析结果怎么看？",
     "expected_section": "metabolite_cross"
    },
    {
     "name": "R15 分泌蛋白",
     "query": "分泌蛋白分析结果怎么解读？",
     "expected_section": "Secreted"
    },
    {
     "name": "R16 统计检验 CV/P",
     "query": "统计检验结果里 CV 和 P value 怎么用？",
     "expected_section": "StatisticalTest"
    }
   ],
   "title_en": "Result interpretation",
   "desc_en": "Explain result tables, plots and parameters with document citations; refuse when documentation does not cover."
  },
  {
   "name": "module-recommendation",
   "title": "分析模块推荐",
   "domain": "recommendation",
   "version": "0.1.0",
   "status": "ready",
   "description": "根据技术类型、输入文件与目标产出，从模块目录中推荐合适的分析模块并说明理由。",
   "inputs": [
    "自然语言需求",
    "技术类型（可选）"
   ],
   "outputs": [
    "推荐模块",
    "理由",
    "参数建议"
   ],
   "tests": [
    {
     "name": "T1 TMT 差异蛋白 + 火山图",
     "query": "我有 TMT 定量表，想做差异分析并出火山图",
     "expected": "diff_statistics"
    },
    {
     "name": "T2 差异蛋白通路富集",
     "query": "差异蛋白想做 GO 和 KEGG 富集，出气泡图",
     "expected": "Enrich"
    },
    {
     "name": "T3 免疫细胞浸润",
     "query": "想估计样本里的免疫细胞比例",
     "expected": "CIBERSORT"
    },
    {
     "name": "T4 生存分析",
     "query": "有表达矩阵和随访数据，想做 KM 曲线和 Cox",
     "expected": "survival"
    },
    {
     "name": "T5 可药性分析",
     "query": "蛋白想做可药性分析，找潜在药物靶点",
     "expected": "Druggability"
    },
    {
     "name": "T6 激酶活性分析",
     "query": "有 MS 表和分组，想做激酶活性分析",
     "expected": "Kinase_Analysis"
    },
    {
     "name": "T7 机器学习建模",
     "query": "想用蛋白表达数据训练分类模型，做 ROC 和特征筛选",
     "expected": "MachineLearning"
    },
    {
     "name": "T8 分子动力学",
     "query": "想模拟蛋白修饰后的分子动力学，看 RMSD/RMSF",
     "expected": "Molecular_Dynamics"
    },
    {
     "name": "T9 分子分型",
     "query": "想做分子分型，用一致性聚类找亚型",
     "expected": "Molecular_Subtype"
    },
    {
     "name": "T10 PTR 关联",
     "query": "有蛋白和转录组数据，想做 PTR 分析",
     "expected": "PTR"
    },
    {
     "name": "T11 WGCNA",
     "query": "想做 WGCNA 共表达网络",
     "expected": "WGCNA"
    },
    {
     "name": "T12 蛋白-代谢组关联",
     "query": "有蛋白和代谢组数据，想做关联分析",
     "expected": "metabolite_cross"
    },
    {
     "name": "T13 缺失值填充",
     "query": "数据有缺失值，想做缺失值填充",
     "expected": "imputation"
    },
    {
     "name": "T14 Q 分类",
     "query": "想做定量质量分类 Q 分类",
     "expected": "Q_classification"
    },
    {
     "name": "T15 热蛋白组 TPP",
     "query": "热蛋白组 TPP 数据想做熔解曲线分析",
     "expected": "TPP"
    },
    {
     "name": "T16 Venn/UpSet 重叠",
     "query": "多个基因列表想做 Venn 和 UpSet 重叠分析",
     "expected": "Overlap_Analysis"
    }
   ],
   "title_en": "Analysis module recommendation",
   "desc_en": "Recommend analysis modules from the catalog based on technology type, inputs and expected outputs."
  }
 ]
};
