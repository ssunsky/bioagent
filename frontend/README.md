# 生信 Agent 与科研问答系统 前端

Next.js 15 + TypeScript + Tailwind 的问答界面。

## 本地运行

```bash
cd frontend
npm install
npm run dev
```

打开 <http://localhost:3000>。

默认请求 `http://localhost:8000`，可通过环境变量覆盖：

```bash
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

## 页面

- `/`：知识库问答（流式接口后续接入，当前为普通 POST）
- 侧边栏/任务面板/结果查看：M2 补充

## 说明

MVP 阶段只做问答；分析 Agent 的任务面板、结果表格和图表放在 M2。
