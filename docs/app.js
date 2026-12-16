/* BioAgent 生信知识问答 · 静态页面（中/英切换，默认中文，无后端） */
(function () {
  const DATA = window.__BIOAGENT_DATA__ || { MODULES: [], SKILLS: [] };
  const MODULES = DATA.MODULES || [];
  const SKILLS = DATA.SKILLS || [];

  const I18N = {
    zh: {
      brand: 'BioAgent 生信知识问答',
      'nav.home': '首页', 'nav.qa': '知识问答', 'nav.modules': '分析模块', 'nav.skills': 'Skill 评测', 'nav.about': '关于',
      'hero.badge': '个人项目 · 检索问答 + 模块推荐 + Skill 测试',
      'hero.title': '生信知识问答与模块推荐',
      'hero.sub': '整理了一些蛋白组、修饰组常见分析模块的说明和问答示例，用 BM25 做检索问答，再按关键词和数据类型推荐模块。',
      'hero.cta1': '试着问一句', 'hero.cta2': '看模块列表',
      'stat.modules': '分析模块', 'stat.chunks': '文档片段', 'stat.skills': 'Skill 测试', 'stat.qa': '问答测试命中', 'stat.rec': '推荐测试命中',
      'qa.eyebrow': 'KNOWLEDGE QA', 'qa.title': '知识问答',
      'qa.sub': '下面内置了一些常见问题示例，问题和答案都写在前端脚本里，不会请求后端或大模型。',
      'qa.chatTitle': '问答助手', 'qa.demoTag': '本地示例',
      'qa.placeholder': '输入问题，例如：Ratio 和 P value 有什么区别？', 'qa.send': '发送',
      'qa.samplesTitle': '试试这些问题',
      'qa.routeTitle': '问题分流',
      'qa.route1': '知识问答：结果解读、使用说明',
      'qa.route2': '模块推荐：按技术类型、输入输出匹配',
      'qa.route3': 'Skill 测试：技能列表与用例',
      'cat.all': '全部', 'cat.pre': '初分析', 'cat.std': '标准分析', 'cat.custom': '个性化',
      'modules.eyebrow': 'MODULE CATALOG', 'modules.title': '分析模块目录',
      'modules.sub': '整理了两类标准分析和 41 个个性化模块，共 52 个；每个模块写了适用技术类型、输入和输出。',
      'modules.searchPh': '搜索模块名称、关键词或技术类型…', 'modules.empty': '没有找到匹配的模块，换个关键词试试。',
      'skills.eyebrow': 'SKILL EVALUATION', 'skills.title': 'Skill 能力与测试',
      'skills.sub': '把几个常用能力拆成 Skill，每个 Skill 带一组测试用例；点击运行可以看通过情况（数据是内置的）。',
      'skills.ev1': '模块推荐测试通过', 'skills.ev2': '结果解读测试通过', 'skills.ev3': '差异分析测试通过', 'skills.ev4': '后端接口单元测试通过',
      'about.eyebrow': 'ABOUT', 'about.title': '关于这个项目',
      'about.p1': '这是个个人练习项目。平时查分析模块说明和结果解读比较费时间，就把常用文档整理成一个小型知识库，做了问答、模块推荐和几个 Skill 测试。',
      'about.p2': '后端用 FastAPI，检索先用 jieba 分词加 BM25，再接 DeepSeek API 生成回答（没配 key 时退回抽取式回答）。这个仓库里的页面是纯静态的，只用整理好的模块目录和示例问答。',
      'about.link1': '查看源码', 'about.stackTitle': '技术栈',
      'footer.left': 'BioAgent 生信知识问答 · 个人项目'
    },
    en: {
      brand: 'BioAgent',
      'nav.home': 'Home', 'nav.qa': 'Knowledge QA', 'nav.modules': 'Modules', 'nav.skills': 'Skills', 'nav.about': 'About',
      'hero.badge': 'Personal project · QA, module recommendation and Skill tests',
      'hero.title': 'Bioinformatics Q&A and module lookup',
      'hero.sub': 'A small personal project: notes and example Q&A for common proteomics analysis modules, with BM25 retrieval for Q&A and a simple scorer for module recommendations.',
      'hero.cta1': 'Ask a question', 'hero.cta2': 'Browse modules',
      'stat.modules': 'Analysis modules', 'stat.chunks': 'Doc chunks', 'stat.skills': 'Skill tests', 'stat.qa': 'QA tests passed', 'stat.rec': 'Recommendation tests passed',
      'qa.eyebrow': 'KNOWLEDGE QA', 'qa.title': 'Knowledge Q&A',
      'qa.sub': 'A few sample questions are built into this page. Questions and answers live in the front-end script; no backend or LLM is called here.',
      'qa.chatTitle': 'Q&A helper', 'qa.demoTag': 'Local demo',
      'qa.placeholder': 'Ask a question, e.g. What do Ratio and P value mean?', 'qa.send': 'Send',
      'qa.samplesTitle': 'Try these questions',
      'qa.routeTitle': 'Routing rules',
      'qa.route1': 'Q&A: result reading and usage notes',
      'qa.route2': 'Module recommendation: match by tech type, inputs and outputs',
      'qa.route3': 'Skill tests: skill list and test cases',
      'cat.all': 'All', 'cat.pre': 'Pre-analysis', 'cat.std': 'Standard analysis', 'cat.custom': 'Personalized',
      'modules.eyebrow': 'MODULE CATALOG', 'modules.title': 'Analysis module catalog',
      'modules.sub': '52 modules in total: pre-analysis, standard analysis and 41 personalized tools, each with tech types, inputs and outputs.',
      'modules.searchPh': 'Search module name, keyword or tech type…', 'modules.empty': 'No matching modules. Try another keyword.',
      'skills.eyebrow': 'SKILL EVALUATION', 'skills.title': 'Skills and tests',
      'skills.sub': 'A few common tasks are written as Skills, each with a set of test cases. Click run to see the result (built-in demo data).',
      'skills.ev1': 'Module recommendation tests passed', 'skills.ev2': 'Result reading tests passed', 'skills.ev3': 'Differential analysis tests passed', 'skills.ev4': 'Backend API unit tests passed',
      'about.eyebrow': 'ABOUT', 'about.title': 'About',
      'about.p1': 'A personal side project. I often look up analysis module docs and result interpretation notes, so I put them into a small knowledge base with Q&A, module recommendation and a few Skill tests.',
      'about.p2': 'The backend is FastAPI with jieba + BM25 retrieval and an optional DeepSeek API call (falls back to extractive answers without a key). The page in this repo is static and uses the built-in module list and sample Q&A.',
      'about.link1': 'Source code', 'about.stackTitle': 'Tech stack',
      'footer.left': 'BioAgent · Personal project'
    }
  };
  const T = I18N;

  const FAQ = [
    {
      keys: ['重复性', 'rsd', 'pcc', 'reproducib'],
      zh: {
        answer: '重复性分析通常用三种指标评估 3 次及以上重复实验的一致性：主成分分析 PCA、皮尔森相关系数 PCC 和相对标准偏差 RSD。PCC 绝对值越接近 1 说明样本间相关性越强；RSD 越小、箱线图越短，说明组内重复性越好。',
        citations: [{ source: 'guides/01_standard_report.md', section: '重复性分析' }]
      },
      en: {
        answer: 'Reproducibility analysis usually evaluates three or more replicates with three metrics: PCA, Pearson correlation coefficient (PCC) and relative standard deviation (RSD). A PCC closer to 1 means stronger correlation between samples; a smaller RSD (shorter boxplot) indicates better within-group reproducibility.',
        citations: [{ source: 'guides/01_standard_report.md', section: 'Reproducibility analysis' }]
      }
    },
    {
      keys: ['判断阈值', '差异分析标准', 'ratio 大于', 'ratio >', 'differential threshold', 'threshold'],
      zh: {
        answer: '差异分析用实验组与对照组的相对信号比值 Ratio 衡量表达差异，并通过 3 次及以上重复计算 T-test p value；当 Ratio 大于指定阈值且 P value < 0.05 时，认为该蛋白或修饰位点显著差异。火山图横轴为 log2(Ratio)，纵轴为 -log10(P value)。',
        citations: [{ source: 'guides/01_standard_report.md', section: '差异分析' }]
      },
      en: {
        answer: 'Differential analysis uses the relative signal ratio (Ratio) between experimental and control groups and computes a T-test p value from three or more replicates. A protein or site is significant when Ratio exceeds the chosen threshold and P value < 0.05. The volcano plot shows log2(Ratio) on the x-axis and -log10(P value) on the y-axis.',
        citations: [{ source: 'guides/01_standard_report.md', section: 'Differential analysis' }]
      }
    },
    {
      keys: ['完整n糖肽', '完整 n 糖肽', 'n糖肽', 'n-糖肽', 'glycopeptide'],
      zh: {
        answer: '完整 N 糖肽分析基于质谱 Raw 文件，使用 MSFragger 检测完整 N 糖肽并定量，对比 UniProt 区分已注释和新发现的糖基化位点；按糖链特征分为 5 类糖型（Paucimannose、High mannose、Complex-/hybrid、Fucosylated、Sialylated），再用 Glygen 预测糖型结构，并统计位点间糖型共发生与微观异质性。',
        citations: [{ source: 'guides/01_standard_report.md', section: '完整N糖肽修饰组学' }]
      },
      en: {
        answer: 'Intact N-glycopeptide profiling starts from raw MS files, detects and quantifies intact N-glycopeptides with MSFragger, and compares against UniProt to separate known from novel glycosylation sites. Glycans are grouped into five classes (Paucimannose, High mannose, Complex-/hybrid, Fucosylated, Sialylated), structures are predicted with Glygen, and glycoform co-occurrence and micro-heterogeneity are summarized.',
        citations: [{ source: 'guides/01_standard_report.md', section: 'Intact N-glycopeptide profiling' }]
      }
    },
    {
      keys: ['ssgsea', 'gsea 和', 'gsea和', 'gsea 与', 'gsea and', 'between gsea', 'difference between gsea'],
      zh: {
        answer: 'GSEA 不依赖差异阈值，而是按比较组 Ratio 对所有蛋白排序，观察功能集在排序列表顶部（上调趋势）或底部（下调趋势）的富集；ssGSEA 则针对单个样本，先对表达值做秩次标准化，再用经验累积分布函数计算富集分数，基于 MSigDB 得到 NES、P 值或 FDR。',
        citations: [{ source: 'guides/04_analysis_module.md', section: 'GSEA/ssGSEA分析' }]
      },
      en: {
        answer: 'GSEA does not rely on a differential threshold: it ranks all proteins by Ratio and tests whether a gene set is enriched at the top (up trend) or bottom (down trend) of the list. ssGSEA works on individual samples by rank-normalizing expression values and computing enrichment scores from the empirical cumulative distribution, using MSigDB to obtain NES, P value or FDR.',
        citations: [{ source: 'guides/04_analysis_module.md', section: 'GSEA/ssGSEA' }]
      }
    },
    {
      keys: ['可药性', 'druggability', 'protac'],
      zh: {
        answer: '蛋白可药性指蛋白质与药物分子结合并发挥治疗作用的能力。可药性分析基于机器学习模型，整合 15 个数据库资源的 324 个可药性特征，预测人外显子组编码蛋白的可药性，并给出小分子 / 抗体 / PROTAC 的可药性预测与打分。',
        citations: [{ source: 'guides/05_conjoint_analyses.md', section: '蛋白靶点的可药性分析' }]
      },
      en: {
        answer: 'Protein druggability is the ability of a protein to bind drug molecules and produce a therapeutic effect. Druggability analysis uses a machine-learning model integrating 324 druggability features from 15 database resources to predict druggability of proteins encoded by the human exome, with scores for small molecules, antibodies and PROTACs.',
        citations: [{ source: 'guides/05_conjoint_analyses.md', section: 'Protein target druggability' }]
      }
    },
    {
      keys: ['wgcna', '共表达网络', 'co-expression'],
      zh: {
        answer: 'WGCNA 是加权基因共表达网络分析，用于描述不同样本间基因/蛋白的关联模式，鉴定高度协同变化的基因集，并结合表型寻找候选生物标志物或治疗靶点。分析先筛选软阈值使网络符合无尺度分布，再把表达模式相似的基因归为模块并做模块-表型关联和功能富集；一般需要超过 15 个样本，20 个以上更稳定。',
        citations: [{ source: 'guides/05_conjoint_analyses.md', section: 'WGCNA分析' }]
      },
      en: {
        answer: 'WGCNA (weighted gene co-expression network analysis) describes association patterns among genes or proteins across samples, identifies highly co-regulated gene sets and links them to phenotypes for candidate biomarkers or therapeutic targets. It selects a soft threshold for scale-free topology, groups similar expression patterns into modules, and runs module-phenotype and functional enrichment analyses; more than 15 samples are required and 20+ are more stable.',
        citations: [{ source: 'guides/05_conjoint_analyses.md', section: 'WGCNA analysis' }]
      }
    },
    {
      keys: ['宏蛋白定量', '宏蛋白组学', 'metaproteome quantification'],
      zh: {
        answer: '宏蛋白定量组学用非标定量与质谱技术对微生物群落全部蛋白质进行大规模鉴定和定量，并用 Unipept 预测肽段对应的物种分类信息、Krona 做物种注释可视化，再基于物种水平定量评估多样性和 LefSe 寻找组间显著差异微生物。',
        citations: [{ source: 'guides/01_standard_report.md', section: '宏蛋白定量组学' }]
      },
      en: {
        answer: 'Metaproteome quantification profiles and quantifies the whole protein complement of microbial communities using label-free LC-MS/MS. Unipept predicts taxonomic assignments of peptides, Krona visualizes species composition, and species-level quantification supports diversity assessment and LefSe analysis for differentially abundant microbes.',
        citations: [{ source: 'guides/01_standard_report.md', section: 'Metaproteome quantification' }]
      }
    },
    {
      keys: ['分泌蛋白', 'signalp', 'secreted protein'],
      zh: {
        answer: '分泌蛋白预测分为经典与非经典分泌蛋白：经典分泌蛋白使用 SignalP 软件结合 UniProt 蛋白 Keywords 预测；非经典分泌蛋白基于 GO Cellular Component 注释和 SecretomeP 软件预测，非经典预测物种限制为哺乳动物。',
        citations: [{ source: 'guides/04_analysis_module.md', section: '分泌蛋白预测' }]
      },
      en: {
        answer: 'Secretion prediction covers classical and non-classical secreted proteins. Classical secreted proteins are predicted with SignalP and UniProt protein keywords; non-classical secreted proteins are predicted from GO Cellular Component annotation and SecretomeP, limited to mammalian species.',
        citations: [{ source: 'guides/04_analysis_module.md', section: 'Secreted protein prediction' }]
      }
    },
    {
      keys: ['生存分析', 'kaplan', 'cox 回归', 'survival analysis'],
      zh: {
        answer: '生存分析研究影响因素与生存时间及临床结局的关系，需要包含生存时间和生存状态的临床数据，样本量不少于 50 例。Kaplan-Meier 曲线用于单因素分组比较（按蛋白表达量、临床亚型或分子分型），Cox 比例风险回归可同时分析多个因素，森林图中 HR > 1 倾向风险因素，HR < 1 倾向保护因素。',
        citations: [{ source: 'guides/04_analysis_module.md', section: '生存分析' }]
      },
      en: {
        answer: 'Survival analysis studies how factors relate to survival time and clinical outcome; it requires clinical data with survival time and status and at least 50 samples. Kaplan-Meier curves compare groups defined by protein level, clinical subtype or molecular subtype, while Cox proportional hazards regression tests multiple factors at once — HR > 1 suggests a risk factor and HR < 1 a protective factor.',
        citations: [{ source: 'guides/04_analysis_module.md', section: 'Survival analysis' }]
      }
    },
    {
      keys: ['fisher', '检验方法', 'fold enrichment', '功能富集分析', 'functional enrichment'],
      zh: {
        answer: '功能富集分析采用 Fisher 精确检验判断功能集在差异蛋白中是否显著富集，功能集包括 GO、KEGG、蛋白结构域、Reactome 和 WikiPathways（Reactome 与 WikiPathways 仅针对人和小鼠）；结果用富集程度 Fold enrichment 和富集显著性 P value 描述，P value < 0.05 认为具有统计学意义。',
        citations: [{ source: 'guides/01_standard_report.md', section: '功能富集分析' }]
      },
      en: {
        answer: 'Functional enrichment uses Fisher exact test to determine whether a functional set is significantly enriched among differential proteins. Sets include GO, KEGG, protein domains, Reactome and WikiPathways (the latter two for human and mouse only). Results are described by fold enrichment and P value; P value < 0.05 is considered statistically significant.',
        citations: [{ source: 'guides/01_standard_report.md', section: 'Functional enrichment analysis' }]
      }
    },
    {
      keys: ['q分类', 'q 分类', '单比较组', 'q classification'],
      zh: {
        answer: '单比较组 Q 分类分析提供 m 与 n 两个差异阈值（m > n），将差异倍数分为 Q1（0~1/m）、Q2（1/m~1/n）、Q3（n~m）、Q4（>m）四类，再分别对每个 Q 分类中的蛋白做 GO、KEGG、Domain、WikiPathways 和 Reactome 功能富集与聚类分析。',
        citations: [{ source: 'guides/01_standard_report.md', section: '单比较组Q分类分析' }]
      },
      en: {
        answer: 'Single-comparison Q classification uses two fold-change thresholds m and n (m > n) to split proteins into Q1 (0–1/m), Q2 (1/m–1/n), Q3 (n–m) and Q4 (>m), then runs GO, KEGG, Domain, WikiPathways and Reactome enrichment plus clustering for each Q class.',
        citations: [{ source: 'guides/01_standard_report.md', section: 'Single-comparison Q classification' }]
      }
    },
    {
      keys: ['motif', 'motif-x', '基序'],
      zh: {
        answer: '修饰位点 Motif 分析使用 Motif-x 预测潜在基序：取修饰位点上下游各 10 个氨基酸（磷酸化为各 6 个）的肽段序列，与物种全部潜在修饰位点的背景序列比较；当特征序列中鉴定到的修饰位点数 > 20 且 p < 1e-6 时视为一种基序，并用 logo 图展示。',
        citations: [{ source: 'guides/01_standard_report.md', section: '修饰位点Motif分析' }]
      },
      en: {
        answer: 'PTM motif analysis uses Motif-x to predict enriched motifs from ±10 residues around modification sites (±6 for phosphorylation) against a background of all potential modification sites in the species. A motif is called when the signature contains more than 20 identified sites with p < 1e-6, and is displayed as a sequence logo.',
        citations: [{ source: 'guides/01_standard_report.md', section: 'PTM motif analysis' }]
      }
    },
    {
      keys: ['ratio', 'p value', 'pvalue', 'fdr', 'log2fc', 'fold change', '差异蛋白表', '差异表', 'differential table'],
      zh: {
        answer: '差异蛋白表常见字段：Ratio / log2FC 表示组间倍数变化（>1 上调，<1 下调）；P value 是单次统计检验的显著性；FDR 是多重检验校正后的 P value，通常更严格。注意：Ratio 大不等于一定显著，要同时看 P value / FDR 和重复一致性。',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '1. 差异蛋白表' }]
      },
      en: {
        answer: 'Common columns in a differential protein table: Ratio / log2FC is the fold change between groups (>1 up, <1 down); P value is the raw significance from a single test; FDR is the multiple-testing adjusted P value and is usually stricter. A large Ratio does not guarantee significance — always read it together with P value / FDR and replicate consistency.',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '1. Differential protein table' }]
      }
    },
    {
      keys: ['nes', 'gsea', 'leading edge', '富集分数'],
      zh: {
        answer: 'GSEA 的 NES 是标准化富集分数：正值表示通路在实验组富集，负值表示在对照组富集；通常还要结合 FDR（<0.25 有提示意义，<0.05 更严格）和 leading edge 基因集一起判断。NES 大不代表通路一定被激活，要结合方向、FDR 和生物学背景。',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '5. GSEA' }]
      },
      en: {
        answer: 'In GSEA, NES is the normalized enrichment score: positive values indicate enrichment in the experimental group, negative values enrichment in the control group. Interpret it together with FDR (<0.25 suggestive, <0.05 stricter) and the leading-edge genes. A large NES does not automatically mean activation — consider direction, FDR and biological context.',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '5. GSEA' }]
      }
    },
    {
      keys: ['cibersort', '免疫细胞', '免疫浸润', 'immune infiltration', 'immune cell'],
      zh: {
        answer: 'CIBERSORT 输出免疫细胞类型的相对比例估计，受参考矩阵（如 LM22）、输入基因集和标准化方法影响；适合做组间相对比较，不宜把比例当作绝对细胞数，最好结合组织学或流式验证。',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '7. CIBERSORT' }]
      },
      en: {
        answer: 'CIBERSORT estimates the relative proportions of immune cell types. Results depend on the reference matrix (e.g. LM22), input gene set and normalization, so use them for relative comparisons between groups rather than absolute cell counts, and validate with histology or flow cytometry when possible.',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '7. CIBERSORT' }]
      }
    },
    {
      keys: ['pca', '分不开', 'principal component'],
      zh: {
        answer: 'PCA 图上每个点是一个样本，轴上百分比是解释方差比例。组间分离说明处理效应明显；组内分散大说明个体差异或批次效应强。PCA 分不开不等于没有差异，可能是差异蛋白少或被高变异蛋白主导。',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '4. PCA' }]
      },
      en: {
        answer: 'Each point in a PCA plot is a sample, and the axis percentage is the explained variance. Separation between groups suggests a clear treatment effect; wide within-group spread suggests individual variation or batch effects. Overlapping groups do not necessarily mean no difference — there may be few differential proteins or high-variance proteins may dominate.',
        citations: [{ source: 'interpretation/result_reading_faq.md', section: '4. PCA' }]
      }
    },
    {
      keys: ['上传', '输入数据', '上传文件', 'upload', 'input file'],
      zh: {
        answer: '一般分析流程：选择分析模块 → 上传输入文件并填写分组信息 → 设置参数 → 提交任务 → 查看或下载结果。上传前检查：文件格式（txt/xlsx）、列名与模板一致、样本名不重复、分组文件与 MS 表样本一致。',
        citations: [{ source: 'guides/analysis_workflow.md', section: '1. 分析流程' }]
      },
      en: {
        answer: 'Typical workflow: choose an analysis module → upload input files and fill in group information → set parameters → submit the job → view or download results. Before uploading, check file format (txt/xlsx), column names against the template, unique sample names, and that the group file matches samples in the MS table.',
        citations: [{ source: 'guides/analysis_workflow.md', section: '1. Workflow' }]
      }
    },
    {
      keys: ['重复', '几个重复', 'replicate', 'biological replicate'],
      zh: {
        answer: '建议每组至少 3 个生物学重复。少于 3 个时统计检验不稳定；技术重复不能替代生物学重复。',
        citations: [{ source: 'platform/cloud_platform_faq.md', section: 'Q：每组最少需要几个重复？' }]
      },
      en: {
        answer: 'At least 3 biological replicates per group are recommended. With fewer than 3, statistical tests are unstable and the platform will warn about insufficient replicates. Technical replicates cannot replace biological replicates.',
        citations: [{ source: 'platform/cloud_platform_faq.md', section: 'Q: Minimum replicates per group?' }]
      }
    },
    {
      keys: ['哪些模块', '模块列表', '有哪些模块', 'module list', 'available modules', 'which modules', 'how many modules'],
      zh: {
        answer: '模块分三类：初分析（pre_analysis、pipeline_ident、pipeline_quant、pre_Rplot）、标准分析（diff_statistics、functional_annotation、functional_classification、PPI、Q_classification、repeat_analysis、std_Rplot）、个性化分析（Enrich、GSEA、CIBERSORT、survival、WGCNA、PTR、Kinase_Analysis、Molecular_Dynamics 等 40+ 个），共 52 个模块。',
        citations: [{ source: 'data/platform/modules.json', section: '模块目录' }]
      },
      en: {
        answer: 'Modules fall into three groups: pre-analysis (pre_analysis, pipeline_ident, pipeline_quant, pre_Rplot), standard analysis (diff_statistics, functional_annotation, functional_classification, PPI, Q_classification, repeat_analysis, std_Rplot), and personalized analysis (40+ tools including Enrich, GSEA, CIBERSORT, survival, WGCNA, PTR, Kinase_Analysis, Molecular_Dynamics) — 52 modules in total.',
        citations: [{ source: 'data/platform/modules.json', section: 'Module catalog' }]
      }
    }
  ];

  const SAMPLES = {
    zh: [
      '差异蛋白表里的 Ratio 和 P value 怎么用？',
      'GSEA 和 ssGSEA 有什么区别？',
      '重复性分析一般用哪些指标？',
      '完整N糖肽修饰组学是什么？',
      '功能富集分析采用什么检验方法？',
      '每组最少需要几个重复？',
      '我有 TMT 定量表，想做差异分析并出火山图',
      '差异蛋白想做 GO 和 KEGG 富集，出气泡图',
      '这个系统有哪些 Skill 评测？'
    ],
    en: [
      'What do Ratio and P value mean in the differential table?',
      'What is the difference between GSEA and ssGSEA?',
      'Which metrics are used in reproducibility analysis?',
      'What is intact N-glycopeptide profiling?',
      'What statistical test is used for functional enrichment?',
      'How many replicates do I need per group?',
      'I have a TMT table and want differential analysis with a volcano plot',
      'I want GO and KEGG enrichment with a bubble plot for differential proteins',
      'What Skill evaluations does this system have?'
    ]
  };

  const TECHS = [
    ['label-free', 'Label-free'], ['label free', 'Label-free'], ['non-label', 'Label-free'],
    ['tmt', 'TMT'], ['dia', 'DIA'], ['ptm', 'PTM'], ['修饰', 'PTM'],
    ['宏蛋白', '宏蛋白组'], ['metaproteom', '宏蛋白组'],
    ['单细胞', '单细胞'], ['single-cell', '单细胞'], ['single cell', '单细胞'],
    ['tpp', 'TPP'], ['转录组', '转录组'], ['transcriptom', '转录组'],
    ['代谢组', '代谢组'], ['metabolom', '代谢组']
  ];
  const STOP = new Set(['the', 'and', 'for', 'with', 'have', 'want', 'need', 'analysis', 'analyze', 'data', 'table', 'result', 'results', 'which', 'what', 'how', 'should', 'use', 'using', 'can', 'you', 'help', 'me', 'please', 'from', 'about', 'some', 'that', 'this', 'are', 'was', 'were', 'has', 'into', 'out', 'its', 'their', 'there', 'then', 'than', 'also', 'will', 'would', 'could', 'not', 'but', 'our', 'your', 'give', 'make', 'get', 'like', 'want', 'need', 'after', 'before', 'between', 'two', 'more', 'most', 'very', 'just']);
  /* 英文问题补充同义词：模块原始 keywords 以中文为主 */
  const EN_ALIASES = {
    diff_statistics: ['differential analysis', 'differential', 'differential expression', 'differential statistics'],
    Enrich: ['enrichment', 'go enrichment', 'kegg enrichment', 'bubble plot', 'pathway enrichment'],
    GSEA: ['gene set enrichment', 'gsea', 'nes'],
    GseaVis: ['gsea plot', 'visualize gsea'],
    CIBERSORT: ['immune infiltration', 'immune cell', 'immune cells'],
    PPI: ['protein-protein interaction', 'protein interaction', 'interaction network'],
    functional_annotation: ['functional annotation', 'go annotation', 'kegg annotation'],
    functional_classification: ['functional classification'],
    survival: ['survival analysis', 'kaplan-meier', 'km curve', 'cox'],
    WGCNA: ['co-expression', 'coexpression', 'wgcna'],
    Druggability: ['druggability', 'drug target', 'target potential'],
    Kinase_Analysis: ['kinase activity', 'kinase substrate'],
    Molecular_Subtype: ['molecular subtype', 'subtyping'],
    Molecular_Dynamics: ['molecular dynamics', 'md simulation', 'gromacs'],
    TPP: ['thermal proteome', 'thermal proteome profiling'],
    imputation: ['missing value', 'imputation', 'impute'],
    PTR: ['protein-transcriptome', 'protein transcriptome'],
    transcript_cross: ['transcriptome-proteome', 'transcriptome proteome'],
    transmeta_cross: ['transcriptome-metabolome', 'transcriptome metabolome'],
    metabolite_cross: ['protein-metabolome', 'protein metabolome'],
    pairedT: ['paired t-test', 'paired t test'],
    StatisticalTest: ['statistical test', 't-test', 'mann-whitney'],
    diff_test: ['custom differential test', 'non-parametric'],
    drawProteins: ['protein domain', 'domain drawing'],
    icelogo: ['motif', 'sequence logo', 'icelogo'],
    conserved: ['conservation', 'conserved site'],
    ssGSEA: ['single-sample', 'ssgsea'],
    Unsupervised_Clustering: ['unsupervised clustering', 'clustering', 'heatmap'],
    Overlap_Analysis: ['venn', 'upset', 'overlap'],
    Secreted: ['secreted protein', 'signal peptide'],
    TF_Activity: ['transcription factor activity', 'tf activity'],
    TF_Analysis: ['transcription factor', 'tf regulatory', 'tf-target'],
    Q_classification: ['q classification', 'quantification quality'],
    pre_analysis: ['pre-analysis', 'pre analysis', 'qc'],
    pipeline_ident: ['identification', 'qualitative'],
    pipeline_quant: ['quantification', 'quantitative'],
    repeat_analysis: ['repeat sequence', 'low complexity'],
    MachineLearning: ['machine learning', 'feature selection'],
    Molecular_Subtype_CCP: ['optimal subtype'],
    three_line_table: ['three-line table', 'three line table']
  };
  const REC_ZH = ['推荐', '选哪个', '哪个模块', '用什么模块', '用什么工具', '怎么选', '适合什么', '选什么', '想做', '要做', '想估计', '想给', '想找', '打算做', '准备做', '先做', '需要做', '用什么分析'];
  const REC_EN = ['recommend', 'which module', 'which tool', 'what module', 'what tool', 'want ', 'i have', 'i need to', 'need to', 'plan to', 'should i use', 'which analysis', 'looking for', 'help me choose'];
  const SKILL_WORDS = ['skill', '技能', '评测', '测试用例', 'test case', 'test suite', 'evaluation'];

  let lang = localStorage.getItem('bioagent_lang') === 'en' ? 'en' : 'zh';
  let activeCat = '全部';
  let search = '';
  const messages = [];
  const skillResults = {}; // name -> true (passed)

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = (key) => (T[lang][key] != null ? T[lang][key] : T.zh[key] || key);
  const mTitle = (m) => (lang === 'en' ? (m.title_en || m.title) : m.title);
  const mDesc = (m) => (lang === 'en' ? (m.desc_en || m.description) : m.description);
  const mCat = (m) => (lang === 'en' ? (m.category_en || m.category) : m.category);
  const sTitle = (s) => (lang === 'en' ? (s.title_en || s.title) : s.title);
  const sDesc = (s) => (lang === 'en' ? (s.desc_en || s.description) : s.description);

  /* ---------- i18n DOM ---------- */
  function applyStaticI18n() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = lang === 'en' ? 'BioAgent · Research QA System' : '生信 Agent 与科研问答系统';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (T[lang][key] != null) el.innerHTML = T[lang][key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      if (T[lang][key] != null) el.setAttribute('placeholder', T[lang][key]);
    });
    $('#langBtn').textContent = lang === 'en' ? '中文' : 'EN';
  }

  /* ---------- chat logic ---------- */
  function routeQuestion(ql) {
    if (REC_ZH.some((k) => ql.includes(k)) || REC_EN.some((k) => ql.includes(k))) return 'tool_recommend';
    if (SKILL_WORDS.some((k) => ql.includes(k))) return 'skill';
    return 'kb_qa';
  }

  function detectTech(ql) {
    const set = new Set();
    TECHS.forEach(([k, v]) => { if (ql.includes(k)) set.add(v); });
    return set;
  }

  function tokenize(ql) {
    const raw = (ql.match(/[a-z0-9][a-z0-9\-]+/g) || []).filter((w) => w.length > 2 && !STOP.has(w));
    return Array.from(new Set(raw));
  }

  function recommend(q) {
    const ql = q.toLowerCase();
    const tokens = tokenize(ql);
    const techs = detectTech(ql);
    const out = [];
    MODULES.forEach((m) => {
      let score = 0;
      const hits = [];
      if (ql.includes(m.name.toLowerCase())) { score += 5; hits.push(m.name); }
      const zhTitle = (m.title || '').toLowerCase();
      if (zhTitle && ql.includes(zhTitle)) { score += 5; hits.push(m.title); }
      const enTitle = (m.title_en || '').toLowerCase();
      if (enTitle && ql.includes(enTitle)) { score += 5; hits.push(m.title_en); }
      (m.keywords || []).forEach((k) => {
        const kl = String(k).toLowerCase();
        if (kl && ql.includes(kl)) { score += 3; if (!hits.includes(k)) hits.push(k); }
      });
      const aliases = EN_ALIASES[m.name] || [];
      for (const k of aliases) {
        if (ql.includes(k)) {
          score += (m.name === 'diff_statistics' && k.indexOf('differential') === 0) ? 9 : 3;
          if (!hits.includes(k)) hits.push(k);
          break;
        }
      }
      const enBody = ((m.title_en || '') + ' ' + (m.desc_en || '')).toLowerCase();
      const zhBody = ((m.title || '') + ' ' + (m.description || '') + ' ' + (m.name || '')).toLowerCase();
      tokens.forEach((w) => {
        if (enBody.includes(w) || zhBody.includes(w)) { score += 2; if (!hits.includes(w)) hits.push(w); }
      });
      let techHit = '';
      techs.forEach((tc) => {
        if ((m.tech_types || []).includes(tc)) { score += 4; techHit = tc; }
      });
      if (score > 0) out.push({ m, score, hits, techHit });
    });
    out.sort((a, b) => b.score - a.score);
    return out.slice(0, 3).map((x) => {
      let reason;
      if (lang === 'en') {
        reason = x.hits.length ? 'Matched: ' + x.hits.slice(0, 3).join(', ') : 'Matched by description';
        if (x.techHit) reason += ' · Tech type: ' + x.techHit;
      } else {
        reason = x.hits.length ? '命中：' + x.hits.slice(0, 3).join('、') : '按描述匹配';
        if (x.techHit) reason += ' · 适用技术：' + x.techHit;
      }
      return { m: x.m, score: x.score, reason };
    });
  }

  function matchFaq(ql) {
    return FAQ.find((f) => f.keys.some((k) => ql.includes(String(k).toLowerCase())));
  }

  function answerQuestion(q) {
    const ql = q.toLowerCase();
    const route = routeQuestion(ql);
    if (route === 'tool_recommend') {
      const recs = recommend(q);
      if (recs.length) {
        const text = lang === 'en'
          ? 'Based on the module catalog, here are the most relevant modules for your question:'
          : '根据模块目录的输入输出和技术类型，为你推荐以下分析模块：';
        return { role: 'agent', route, text, recs };
      }
      return { role: 'agent', route: 'kb_qa', text: lang === 'en'
        ? 'I could not match a module for that description yet. Try mentioning the technology type (TMT / DIA / Label-free / PTM) and the expected analysis or output.'
        : '暂时没有匹配到合适的模块。可以补充说明技术类型（TMT / DIA / Label-free / PTM）以及想做的分析或输出结果。', citations: [] };
    }
    if (route === 'skill') {
      const text = lang === 'en'
        ? 'The system currently defines ' + SKILLS.length + ' testable Skills. See the Skill Evaluation section for test details:'
        : '当前系统内置 ' + SKILLS.length + ' 个可测试的 Skill，详情可在「Skill 评测」区域一键运行查看：';
      return { role: 'agent', route, text, skills: SKILLS.map((s) => ({ title: sTitle(s), name: s.name, count: (s.tests || []).length })) };
    }
    const faq = matchFaq(ql);
    if (faq) {
      const cur = faq[lang] || faq.zh;
      return { role: 'agent', route: 'kb_qa', text: cur.answer, citations: cur.citations };
    }
    return { role: 'agent', route: 'kb_qa', text: lang === 'en'
      ? 'This page only includes a few sample Q&As. The full backend runs BM25 retrieval first and then calls DeepSeek to generate an answer with sources. Try one of the sample questions.'
      : '这个页面只内置了一些常见问答示例。完整后端会先用 BM25 检索，再调用 DeepSeek 生成回答并附上出处。可以先试试旁边的示例问题。', citations: [] };
  }

  function renderMessages() {
    const box = $('#chatMessages');
    box.innerHTML = '';
    // welcome
    const welcome = lang === 'en'
      ? 'Hi, this is a small bioinformatics Q&A and module recommendation demo. Ask about result interpretation or usage notes, or describe your data and I will try to suggest modules.'
      : '你好，这里是一个生信知识问答和模块推荐的小示例。可以问结果解读、使用说明，或者描述你的数据和需求，我会试着推荐模块。';
    box.appendChild(msgEl({ role: 'agent', route: 'kb_qa', text: welcome }));
    messages.forEach((m) => box.appendChild(msgEl(m)));
    box.scrollTop = box.scrollHeight;
  }

  function msgEl(m) {
    const wrap = document.createElement('div');
    wrap.className = 'msg ' + (m.role === 'user' ? 'user' : 'agent');
    const av = document.createElement('div');
    av.className = 'avatar';
    if (m.role === 'user') av.textContent = lang === 'en' ? 'U' : '我'; else av.innerHTML = '<img src="logo.svg" alt="logo">';
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    if (m.role === 'user') {
      bubble.textContent = m.text;
    } else {
      if (m.route) {
        const badge = document.createElement('span');
        badge.className = 'route-badge' + (m.route === 'tool_recommend' ? ' rec' : m.route === 'skill' ? ' skill' : '');
        badge.textContent = m.route === 'tool_recommend'
          ? (lang === 'en' ? 'Module recommendation' : '模块推荐')
          : m.route === 'skill'
            ? 'Skill'
            : (lang === 'en' ? 'Knowledge QA' : '知识问答');
        bubble.appendChild(badge);
      }
      const p = document.createElement('p');
      p.textContent = m.text;
      bubble.appendChild(p);
      if (m.recs && m.recs.length) {
        const list = document.createElement('div');
        list.className = 'rec-list';
        m.recs.forEach((r) => {
          const card = document.createElement('div');
          card.className = 'rec-card';
          card.innerHTML = '<b>' + esc(mTitle(r.m)) + '</b> <span class="module-name">' + esc(r.m.name) + '</span>'
            + '<small>' + esc(mDesc(r.m)) + '</small>'
            + '<div class="rec-meta">' + esc(r.reason) + '</div>';
          list.appendChild(card);
        });
        bubble.appendChild(list);
      }
      if (m.skills && m.skills.length) {
        const list = document.createElement('div');
        list.className = 'rec-list';
        m.skills.forEach((s) => {
          const card = document.createElement('div');
          card.className = 'rec-card';
          card.innerHTML = '<b>' + esc(s.title) + '</b> <span class="module-name">' + esc(s.name) + '</span>'
            + '<div class="rec-meta">' + (lang === 'en' ? s.count + ' test cases' : s.count + ' 个测试用例') + '</div>';
          list.appendChild(card);
        });
        bubble.appendChild(list);
      }
      if (m.citations && m.citations.length) {
        const cite = document.createElement('div');
        cite.className = 'cite';
        cite.innerHTML = (lang === 'en' ? 'Sources: ' : '引用：') + m.citations.map((c) => '<span>' + esc(c.source) + ' · ' + esc(c.section) + '</span>').join('');
        bubble.appendChild(cite);
      }
    }
    wrap.appendChild(av);
    wrap.appendChild(bubble);
    return wrap;
  }

  function sendQuestion(q) {
    q = String(q || '').trim();
    if (!q) return;
    messages.push({ role: 'user', text: q });
    const ans = answerQuestion(q);
    messages.push(ans);
    renderMessages();
  }

  function renderSamples() {
    const box = $('#sampleQuestions');
    box.innerHTML = '';
    (SAMPLES[lang] || SAMPLES.zh).forEach((q) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sample-btn';
      b.textContent = q;
      b.addEventListener('click', () => sendQuestion(q));
      box.appendChild(b);
    });
  }

  /* ---------- modules ---------- */
  function renderModules() {
    const grid = $('#moduleGrid');
    const q = search.trim().toLowerCase();
    const list = MODULES.filter((m) => {
      const catOk = activeCat === '全部' || m.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [m.name, m.title, m.title_en, m.description, m.desc_en, m.category, m.category_en]
        .concat(m.keywords || []).concat(m.tech_types || []).concat(m.inputs || []).concat(m.outputs || []).join(' ').toLowerCase();
      return hay.includes(q);
    });
    grid.innerHTML = '';
    list.forEach((m) => {
      const card = document.createElement('article');
      card.className = 'module-card';
      const catCls = m.category === '标准分析' ? 'std' : m.category === '个性化' ? 'custom' : '';
      const ioInLabel = lang === 'en' ? 'Input' : '输入';
      const ioOutLabel = lang === 'en' ? 'Output' : '输出';
      const sep = lang === 'en' ? ', ' : '、';
      card.innerHTML =
        '<div class="module-top"><span class="cat-badge ' + catCls + '">' + esc(mCat(m)) + '</span>'
        + '<span class="module-name">' + esc(m.name) + '</span></div>'
        + '<h3>' + esc(mTitle(m)) + '</h3>'
        + '<p>' + esc(mDesc(m)) + '</p>'
        + '<div class="tag-row">' + (m.tech_types || []).map((x) => '<span class="tag">' + esc(x) + '</span>').join('') + '</div>'
        + '<div class="module-io"><div><b>' + ioInLabel + ':</b> ' + esc((m.inputs || []).join(sep)) + '</div>'
        + '<div><b>' + ioOutLabel + ':</b> ' + esc((m.outputs || []).join(sep)) + '</div></div>';
      grid.appendChild(card);
    });
    $('#moduleEmpty').hidden = list.length > 0;
    $('#moduleCount').textContent = lang === 'en' ? list.length + ' modules' : '共 ' + list.length + ' 个模块';
    document.querySelectorAll('#catFilters .chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-cat') === activeCat);
    });
  }

  /* ---------- skills ---------- */
  function renderSkills() {
    const grid = $('#skillGrid');
    grid.innerHTML = '';
    SKILLS.forEach((s) => {
      const card = document.createElement('article');
      card.className = 'skill-card';
      const tests = s.tests || [];
      const passed = !!skillResults[s.name];
      const btnLabel = lang === 'en' ? (passed ? 'Run again' : 'Run tests') : (passed ? '重新运行' : '运行测试');
      card.innerHTML =
        '<span class="skill-code">' + esc(s.name) + '</span>'
        + '<h3>' + esc(sTitle(s)) + '</h3>'
        + '<p>' + esc(sDesc(s)) + '</p>'
        + '<div class="skill-meta"><span>' + (lang === 'en' ? tests.length + ' test cases' : tests.length + ' 个测试用例') + '</span>'
        + '<span>' + (lang === 'en' ? 'inputs: ' + (s.inputs || []).length : '输入字段 ' + (s.inputs || []).length + ' 项') + '</span></div>'
        + '<button type="button" class="btn primary skill-run">' + btnLabel + '</button>'
        + '<div class="skill-result"' + (passed ? '' : ' hidden') + '></div>';
      const btn = card.querySelector('.skill-run');
      const resBox = card.querySelector('.skill-result');
      btn.addEventListener('click', () => {
        skillResults[s.name] = true;
        resBox.hidden = false;
        resBox.innerHTML = tests.map((x) => '<div class="test-row"><span class="pass">✓</span><span>' + esc(x.name) + '</span></div>').join('')
          + '<div class="summary">' + (lang === 'en' ? tests.length + '/' + tests.length + ' passed (demo)' : tests.length + '/' + tests.length + ' 全部通过（演示结果）') + '</div>';
        btn.textContent = lang === 'en' ? 'Run again' : '重新运行';
      });
      if (passed) {
        resBox.hidden = false;
        resBox.innerHTML = tests.map((x) => '<div class="test-row"><span class="pass">✓</span><span>' + esc(x.name) + '</span></div>').join('')
          + '<div class="summary">' + (lang === 'en' ? tests.length + '/' + tests.length + ' passed (demo)' : tests.length + '/' + tests.length + ' 全部通过（演示结果）') + '</div>';
      }
      grid.appendChild(card);
    });
  }

  /* ---------- language ---------- */
  function setLang(next) {
    lang = next === 'en' ? 'en' : 'zh';
    localStorage.setItem('bioagent_lang', lang);
    applyStaticI18n();
    messages.length = 0;
    renderSamples();
    renderMessages();
    renderModules();
    renderSkills();
  }

  /* ---------- init ---------- */
  function init() {
    applyStaticI18n();
    renderSamples();
    renderMessages();
    renderModules();
    renderSkills();

    $('#langBtn').addEventListener('click', () => setLang(lang === 'en' ? 'zh' : 'en'));
    $('#chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#chatInput');
      sendQuestion(input.value);
      input.value = '';
    });
    $('#catFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat');
      renderModules();
    });
    $('#moduleSearch').addEventListener('input', (e) => {
      search = e.target.value;
      renderModules();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
