"use client";

import { useState } from "react";

type Citation = {
  source: string;
  section?: string | null;
  snippet?: string | null;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    const question = input.trim();
    if (!question || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setLoading(true);

    try {
      const resp = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer, citations: data.citations },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "请求失败，请确认后端已启动（默认 http://localhost:8000）。",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex flex-1 flex-col gap-4">
      <div className="flex-1 space-y-4 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4">
        {messages.length === 0 && (
          <p className="text-sm text-slate-500">
            试着问：「差异蛋白表里的 Ratio 和 P value 怎么用？」或「GSEA 的 NES 为负说明什么？」
          </p>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`rounded-lg p-3 text-sm ${
              msg.role === "user"
                ? "ml-auto max-w-[85%] bg-blue-600 text-white"
                : "mr-auto max-w-[90%] bg-slate-100 text-slate-900"
            }`}
          >
            <p className="whitespace-pre-wrap">{msg.content}</p>
            {msg.citations && msg.citations.length > 0 && (
              <ul className="mt-2 space-y-1 border-t border-slate-300 pt-2 text-xs text-slate-600">
                {msg.citations.map((c, i) => (
                  <li key={i}>
                    依据：{c.source}
                    {c.section ? ` · ${c.section}` : ""}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        {loading && <p className="text-xs text-slate-400">正在检索知识库…</p>}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder="输入你的问题…"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
        <button
          onClick={send}
          disabled={loading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          发送
        </button>
      </div>
    </section>
  );
}
