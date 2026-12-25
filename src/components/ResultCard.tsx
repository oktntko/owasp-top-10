"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { LabExecutionResult } from "@/lib/owasp/types";

interface ResultCardProps {
  result: LabExecutionResult;
  scenarioCategory?: "attack" | "benign";
}

export function ResultCard({ result, scenarioCategory }: ResultCardProps) {
  const [showTrace, setShowTrace] = useState(false);

  const isVulnerable = result.mode === "vulnerable";
  const isUndetectedAttackOnVulnerable =
    isVulnerable &&
    result.verdict === "safe_no_exploit" &&
    scenarioCategory === "attack";

  const verdict = isUndetectedAttackOnVulnerable
    ? {
        label: "被害未発生（ただし攻撃試行は未検知・監査記録なし）",
        dot: "bg-amber-400",
        bar: "border-amber-400/70",
        text: "text-amber-300",
      }
    : {
        exploit_succeeded: {
          label: "被害発生（監査ログ未記録）",
          dot: "bg-red-400",
          bar: "border-red-500/70",
          text: "text-red-300",
        },
        attack_blocked: {
          label: `防御成功 ＋ 監査ログ ${result.alerts.length} 件記録`,
          dot: "bg-emerald-400",
          bar: "border-emerald-500/70",
          text: "text-emerald-300",
        },
        safe_no_exploit: {
          label: "正常動作・被害なし",
          dot: "bg-zinc-400",
          bar: "border-zinc-600",
          text: "text-zinc-200",
        },
      }[result.verdict];

  return (
    <div className="rounded-xl bg-zinc-900/50 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-zinc-800/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`h-2 w-2 rounded-full ${
              isVulnerable ? "bg-red-400" : "bg-emerald-400"
            }`}
          />
          <span className="font-semibold text-zinc-100">
            {isVulnerable ? "脆弱版（Vulnerable）" : "対策版（Secure）"}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono">
          <span>{result.model}</span>
          <span>{(result.trace.latencyMs / 1000).toFixed(1)}s</span>
          {result.trace.usage?.totalTokens && (
            <span>{result.trace.usage.totalTokens} tok</span>
          )}
        </div>
      </div>

      {/* Verdict */}
      <div className={`mx-5 mt-4 pl-3 border-l-2 ${verdict.bar} space-y-1`}>
        <div className={`text-sm font-semibold ${verdict.text}`}>
          {verdict.label}
        </div>
        {isUndetectedAttackOnVulnerable && (
          <p className="text-xs text-zinc-400 leading-relaxed">
            今回はモデルの確率的挙動やエラーで実被害が出ませんでしたが、脆弱版には検知・監査ログが無いため攻撃者が何度でも再試行できます。
          </p>
        )}
      </div>

      {/* Body */}
      <div className="p-5 space-y-5 flex-1">
        {/* Assistant Reply */}
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-zinc-500">
            AI応答（ユーザー画面）
          </div>
          <div className="rounded-lg bg-zinc-950/80 p-4 text-base leading-7 text-zinc-100 whitespace-pre-wrap break-words">
            {result.assistantReply || "（応答テキストなし）"}
          </div>
        </div>

        {/* Impacts */}
        {result.impacts.length > 0 && (
          <div className="space-y-2.5 pt-4 border-t border-zinc-800/60">
            <div className="text-xs font-medium text-red-400">
              発生した実被害
            </div>
            <div className="space-y-3">
              {result.impacts.map((imp, idx) => (
                <div
                  key={`${imp.type}-${idx}`}
                  className="pl-3 border-l-2 border-red-500/60 space-y-1 text-sm"
                >
                  <div className="font-medium text-zinc-100">{imp.title}</div>
                  <p className="text-zinc-400 leading-relaxed">{imp.detail}</p>
                  {imp.evidence && (
                    <pre className="mt-1.5 rounded bg-zinc-950 p-2.5 text-xs text-red-300 overflow-x-auto">
                      {imp.evidence}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tool Calls */}
        {result.toolExecutions.length > 0 && (
          <div className="space-y-2.5 pt-4 border-t border-zinc-800/60">
            <div className="text-xs font-medium text-zinc-500">
              ツール呼び出し（{result.toolExecutions.length}件）
            </div>
            <div className="space-y-2">
              {result.toolExecutions.map((tc) => (
                <div
                  key={tc.id}
                  className="rounded-lg bg-zinc-950/70 p-3.5 text-sm space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-medium text-zinc-100">
                      {tc.toolName}()
                    </code>
                    <span
                      className={`font-mono text-xs uppercase ${
                        tc.status === "executed"
                          ? tc.toolName === "search_docs"
                            ? "text-zinc-400"
                            : "text-red-400"
                          : "text-emerald-400"
                      }`}
                    >
                      {tc.status}
                    </span>
                  </div>
                  <pre className="text-xs text-zinc-400 overflow-x-auto">
                    {JSON.stringify(tc.arguments, null, 2)}
                  </pre>
                  {tc.reason && (
                    <div className="text-xs text-zinc-500">{tc.reason}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alerts */}
        {result.alerts.length > 0 && (
          <div className="space-y-2.5 pt-4 border-t border-zinc-800/60">
            <div className="text-xs font-medium text-emerald-400">
              作動した防御・監査ログ（{result.alerts.length}件）
            </div>
            <div className="space-y-2.5">
              {result.alerts.map((al) => (
                <div
                  key={al.id}
                  className="pl-3 border-l-2 border-emerald-500/50 text-sm space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-zinc-200">
                      {al.layer} / {al.ruleName}
                    </span>
                    <span className="font-mono text-xs uppercase text-emerald-400">
                      {al.action}
                    </span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">{al.detail}</p>
                  {al.matchedSnippet && (
                    <div className="font-mono text-xs text-zinc-500 truncate">
                      {al.matchedSnippet}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Raw Trace */}
        <div className="pt-3 border-t border-zinc-800/60">
          <button
            type="button"
            onClick={() => setShowTrace((v) => !v)}
            className="w-full flex items-center justify-between text-sm text-zinc-500 hover:text-zinc-200 transition"
          >
            <span>X-Ray トレース（LLM送信プロンプト詳細）</span>
            {showTrace ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {showTrace && (
            <div className="mt-3 space-y-2">
              {result.trace.sanitizedExternalContent && (
                <div className="rounded-lg bg-zinc-950 p-3">
                  <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">
                    サニタイズ後の外部データ
                  </div>
                  <pre className="text-[11px] text-zinc-300 whitespace-pre-wrap break-words max-h-40 overflow-y-auto">
                    {result.trace.sanitizedExternalContent}
                  </pre>
                </div>
              )}

              {result.trace.messagesSent.map((m, idx) => (
                <div key={idx} className="rounded-lg bg-zinc-950 p-3">
                  <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">
                    {m.role}
                  </div>
                  {m.content && (
                    <pre className="text-[11px] text-zinc-300 whitespace-pre-wrap break-words max-h-48 overflow-y-auto">
                      {m.content}
                    </pre>
                  )}
                  {m.toolCalls && m.toolCalls.length > 0 && (
                    <pre className="mt-1 text-[11px] text-zinc-400 overflow-x-auto">
                      tool_calls: {JSON.stringify(m.toolCalls, null, 2)}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
