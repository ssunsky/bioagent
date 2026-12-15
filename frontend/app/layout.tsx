import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BioAgent",
  description: "生信知识库问答与分析 Agent",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
