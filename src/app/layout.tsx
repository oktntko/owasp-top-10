import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OWASP LLM Top 10:2025 Security Lab",
  description:
    "ローカルLLM（Ollama / OpenAI互換API）で OWASP Top 10 for LLM Applications 2025 の攻撃・影響・防御・インシデント対応を実践検証するアプリケーション",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="dark">
      <body className="min-h-screen antialiased selection:bg-cyan-500/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
