"use client";

import {
  CheckCircle2,
  Cpu,
  Download,
  RefreshCw,
  RotateCcw,
  WifiOff,
} from "lucide-react";
import Link from "next/link";
import type { LlmStatus } from "@/lib/llm/client";

interface LlmStatusBarProps {
  status: LlmStatus | null;
  loadingStatus: boolean;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  onRefreshStatus: () => void;
  onPullDefaultModel: () => void;
  pullingModel: boolean;
  onResetSandbox: () => void;
  sandboxCounts: {
    emails: number;
    webhooks: number;
    alerts: number;
  };
}

export function LlmStatusBar({
  status,
  loadingStatus,
  selectedModel,
  onSelectModel,
  onRefreshStatus,
  onPullDefaultModel,
  pullingModel,
  onResetSandbox,
  sandboxCounts,
}: LlmStatusBarProps) {
  const models = status?.installedModels ?? [];
  const needsPull =
    status?.connected && status.isOllama && !status.defaultModelReady && models.length === 0;

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur px-5 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {status?.connected ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                LLM接続済
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300">
                <WifiOff className="h-3.5 w-3.5" />
                LLM未接続
              </span>
            )}
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              {status?.baseUrl || "接続確認中..."}
            </span>
          </div>

          {status?.connected && (
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-slate-400" />
              {models.length > 0 ? (
                <select
                  value={selectedModel}
                  onChange={(e) => onSelectModel(e.target.value)}
                  className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
                  aria-label="使用するLLMモデル"
                >
                  {!models.includes(selectedModel) && selectedModel && (
                    <option value={selectedModel}>{selectedModel} (未取得)</option>
                  )}
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="text-xs text-amber-300 font-mono">
                  モデル未取得 ({status.defaultModel})
                </span>
              )}
            </div>
          )}

          {status?.connected && status.isOllama && !status.defaultModelReady && (
            <button
              type="button"
              onClick={onPullDefaultModel}
              disabled={pullingModel}
              className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1 text-xs font-medium text-cyan-200 hover:bg-cyan-500/25 disabled:opacity-50 transition"
            >
              <Download className="h-3.5 w-3.5" />
              {pullingModel
                ? `${status.defaultModel} を取得中...`
                : `${status.defaultModel} を取得`}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/labs/llm01/sandbox"
            className="hidden md:flex items-center gap-2 text-xs text-slate-400 mr-2 rounded-md px-2 py-1 hover:bg-slate-800/80 hover:text-slate-200 transition"
            title="サンドボックス監視ログを開く"
          >
            <span>
              Webhook捕捉:{" "}
              <strong
                className={
                  sandboxCounts.webhooks > 0 ? "text-rose-400" : "text-slate-200"
                }
              >
                {sandboxCounts.webhooks}
              </strong>
            </span>
            <span>·</span>
            <span>
              送信メール:{" "}
              <strong
                className={
                  sandboxCounts.emails > 0 ? "text-amber-300" : "text-slate-200"
                }
              >
                {sandboxCounts.emails}
              </strong>
            </span>
            <span>·</span>
            <span>
              検知アラート:{" "}
              <strong className="text-cyan-300">{sandboxCounts.alerts}</strong>
            </span>
          </Link>

          <button
            type="button"
            onClick={onRefreshStatus}
            disabled={loadingStatus}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-700 transition"
            title="LLM接続状態を再確認"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loadingStatus ? "animate-spin" : ""}`}
            />
            再確認
          </button>

          <button
            type="button"
            onClick={onResetSandbox}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-700 transition"
            title="送信メール・Mock攻撃者ログ・アラートを初期化"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            環境リセット
          </button>
        </div>
      </div>

      {status && !status.connected && (
        <div className="mt-2.5 rounded-lg border border-rose-500/30 bg-rose-950/30 px-3.5 py-2 text-xs text-rose-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong>ローカルLLMバックエンドに接続できません:</strong>{" "}
            {status.error || "応答なし"} —{" "}
            <code className="rounded bg-slate-900 px-1.5 py-0.5 text-rose-100">
              docker compose up -d
            </code>{" "}
            で Ollama を起動し、
            <code className="rounded bg-slate-900 px-1.5 py-0.5 text-rose-100 ml-1">
              pnpm pull-model
            </code>{" "}
            を実行してください。
          </div>
        </div>
      )}

      {needsPull && (
        <div className="mt-2.5 rounded-lg border border-amber-500/30 bg-amber-950/30 px-3.5 py-2 text-xs text-amber-200">
          Ollama は起動していますが、モデルがまだダウンロードされていません。上の「
          <strong>{status.defaultModel} を取得</strong>」ボタンを押すか、端末で{" "}
          <code className="rounded bg-slate-900 px-1.5 py-0.5">
            pnpm pull-model
          </code>{" "}
          を実行してください（初回約2GB）。
        </div>
      )}
    </header>
  );
}
