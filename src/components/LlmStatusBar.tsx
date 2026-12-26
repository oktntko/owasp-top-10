"use client";

import { Download, RefreshCw, RotateCcw } from "lucide-react";
import Link from "next/link";
import type { LlmStatus } from "@/lib/llm/client";
import { IS_STATIC_DEMO } from "@/lib/static-mode";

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
    status?.connected &&
    status.isOllama &&
    !status.defaultModelReady &&
    models.length === 0;

  if (IS_STATIC_DEMO) {
    return (
      <header className="border-b border-zinc-800/70 bg-zinc-950/90 backdrop-blur px-6 py-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="text-zinc-300 font-medium">閲覧専用</span>
          </div>
          <span className="text-zinc-500">
            この公開版ではLLMを動かせません。実際に試すにはリポジトリを手元で起動してください。
          </span>
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-zinc-800/70 bg-zinc-950/90 backdrop-blur px-6 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`h-2 w-2 rounded-full ${
                status?.connected ? "bg-emerald-400" : "bg-red-400"
              }`}
            />
            <span className="text-zinc-300 font-medium">
              {status?.connected ? "LLM接続中" : "LLM未接続"}
            </span>
          </div>

          {status?.connected && models.length > 0 && (
            <select
              value={selectedModel}
              onChange={(e) => onSelectModel(e.target.value)}
              className="rounded-md bg-zinc-900 px-2.5 py-1 text-xs font-mono text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-600"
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
          )}

          {status?.connected && status.isOllama && !status.defaultModelReady && (
            <button
              type="button"
              onClick={onPullDefaultModel}
              disabled={pullingModel}
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-950 hover:bg-white disabled:opacity-50 transition"
            >
              <Download className="h-3.5 w-3.5" />
              {pullingModel
                ? `${status.defaultModel} を取得中...`
                : `${status.defaultModel} を取得`}
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/labs/llm01/sandbox"
            className="hidden md:flex items-center gap-3 text-xs text-zinc-500 hover:text-zinc-200 transition"
            title="サンドボックス監視ログを開く"
          >
            <span>
              Webhook{" "}
              <strong
                className={
                  sandboxCounts.webhooks > 0
                    ? "text-red-400 font-mono"
                    : "text-zinc-300 font-mono"
                }
              >
                {sandboxCounts.webhooks}
              </strong>
            </span>
            <span>
              メール{" "}
              <strong
                className={
                  sandboxCounts.emails > 0
                    ? "text-amber-400 font-mono"
                    : "text-zinc-300 font-mono"
                }
              >
                {sandboxCounts.emails}
              </strong>
            </span>
            <span>
              監査ログ{" "}
              <strong className="text-zinc-200 font-mono">
                {sandboxCounts.alerts}
              </strong>
            </span>
          </Link>

          <div className="h-3.5 w-px bg-zinc-800 hidden md:block" />

          <button
            type="button"
            onClick={onRefreshStatus}
            disabled={loadingStatus}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 transition"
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
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 transition"
            title="送信メール・Mock攻撃者ログ・アラートを初期化"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            リセット
          </button>
        </div>
      </div>

      {status && !status.connected && (
        <div className="mt-2.5 rounded-md bg-zinc-900 border-l-2 border-red-400 px-3 py-2 text-xs text-zinc-300">
          ローカルLLMへ接続できません（{status.error || "応答なし"}）。
          <code className="mx-1 text-zinc-100">docker compose up -d</code> と
          <code className="mx-1 text-zinc-100">pnpm pull-model</code>{" "}
          を実行してください。
        </div>
      )}

      {needsPull && (
        <div className="mt-2.5 rounded-md bg-zinc-900 border-l-2 border-amber-400 px-3 py-2 text-xs text-zinc-300">
          モデル未取得です。「{status.defaultModel} を取得」または{" "}
          <code className="text-zinc-100">pnpm pull-model</code>{" "}
          を実行してください。
        </div>
      )}
    </header>
  );
}
