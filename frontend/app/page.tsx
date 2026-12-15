import Chat from "@/components/Chat";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-4 p-6">
      <header>
        <h1 className="text-2xl font-semibold">生信 Agent 与科研问答系统</h1>
        <p className="mt-1 text-sm text-slate-500">
          生信云平台知识库问答 · 结果解读 · 分析 Agent（MVP）
        </p>
      </header>
      <Chat />
    </main>
  );
}
