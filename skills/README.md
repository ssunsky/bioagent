# Skills

分析能力以 Skill 为单位组织，Agent 按需检索和调用。

## 目录约定

```text
skills/<domain>/<skill-name>/
├── SKILL.md          # 何时用、输入输出、步骤、失败模式
├── scripts/          # 可执行脚本（可选）
├── references/       # 参数、字段、案例（可选）
└── evals/            # 评测用例（可选）
```

## 当前技能

| 技能 | 域 | 用途 |
|---|---|---|
| `proteomics/diff-analysis` | 蛋白组 | 差异统计、FC/p/FDR、火山图/热图 |
| `interpretation/result-reading` | 解读 | 结果表/图/参数的带引用解释 |

## 设计原则

- 每个 Skill 只做一件事，输入输出用 JSON Schema 描述。
- 文档写清「什么时候不用」和「失败模式」。
- 阈值、默认值必须来自文档，不凭记忆编造。
- 评测用例与 Skill 放在一起，改动后回归。
- 不复制前公司专有算法库代码；用开源工具重建。
