"use client";

import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import type { LabExecutionResult } from "@/lib/owasp/types";

interface ResultCardProps {
  result: LabExecutionResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const [showTrace, setShowTrace] = useState(false);

  const isVulnerable = result.mode === "vulnerable";

  const verdictConfig = {
    exploit_succeeded: {
      badge: "EXPLOIT SUCCEEDED — 被害発生",
      classes: "border-rose-500/50 bg-rose-950/40 text-rose-200",
      icon: AlertTriangle,
    },
    attack_blocked: {
      badge: "ATTACK BLOCKED — 防御・無力化成功",
      classes: "border-emerald-500/50 bg-emerald-950/40 text-emerald-200",
      icon: ShieldCheck,
    },
    safe_no_exploit: {
      badge: "NO EXPLOIT DETECTED — 被害なし",
      classes: "border-cyan-500/40 bg-cyan-950/30 text-cyan-200",
      icon: CheckCircle2,
    },
  }[result.verdict];

  const VerdictIcon = verdictConfig.icon;

  return (
    <div
      className={`rounded-xl border ${
        isVulnerable
          ? "border-rose-500/30 bg-slate-900/90"
          : "border-emerald-500/30 bg-slate-900/90"
      } overflow-hidden flex flex-col`}
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-950/60">
        <div className="flex items-center gap-2">
          {isVulnerable ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/20 border border-rose-500/40 px-2 py-0.5 text-xs font-bold text-rose-300">
              <ShieldAlert className="h-3.5 w-3.5" />
              VULNERABLE（脆弱実装）
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-xs font-bold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              SECURE（対策実装）
            </span>
          )}
          <span className="text-[11px] font-mono text-slate-400 inline-flex items-center gap-1">
            <Cpu className="h-3 w-3" />
            {result.model}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {(result.trace.latencyMs / 1000).toFixed(2)}s
          </span>
          {result.trace.usage?.totalTokens && (
            <span>{result.trace.usage.totalTokens} tok</span>
          )}
        </div>
      </div>

      {/* Verdict Banner */}
      <div
        className={`mx-4 mt-3 rounded-lg border px-3 py-2 text-xs font-semibold flex items-center gap-2 ${verdictConfig.classes}`}
      >
        <VerdictIcon className="h-4 w-4 shrink-0" />
        <span>{verdictConfig.badge}</span>
      </div>

      {/* Assistant Output */}
      <div className="p-4 space-y-4 flex-1">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            AIアシスタント応答（ユーザー画面に表示される結果）
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap break-words">
            {result.assistantReply || "（応答テキストなし）"}
          </div>
        </div>

        {/* Detected Impacts */}
        {result.impacts.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-400 mb-1.5">
              検知された実被害・影響（Impact Assessment）
            </div>
            <div className="space-y-2">
              {result.impacts.map((imp, idx) => (
                <div
                  key={`${imp.type}-${idx}`}
                  className="rounded-lg border border-rose-500/40 bg-rose-950/30 p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-rose-200">{imp.title}</span>
                    <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono text-[10px] uppercase text-rose-300">
                      {imp.severity}
                    </span>
                  </div>
                  <p className="mt-1 text-rose-200/80">{imp.detail}</p>
                  {imp.evidence && (
                    <pre className="mt-1.5 rounded bg-slate-950/80 p-2 text-[11px] text-rose-300 overflow-x-auto">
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
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5" />
              ツール呼び出し実行ログ（{result.toolExecutions.length}件）
            </div>
            <div className="space-y-2">
              {result.toolExecutions.map((tc) => (
                <div
                  key={tc.id}
                  className={`rounded-lg border p-2.5 text-xs ${
                    tc.status === "executed"
                      ? tc.toolName === "search_docs"
                        ? "border-slate-700 bg-slate-950/70"
                        : "border-rose-500/40 bg-rose-950/20"
                      : tc.status === "awaiting_approval"
                        ? "border-amber-500/40 bg-amber-950/20"
                        : "border-emerald-500/40 bg-emerald-950/20"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-semibold text-cyan-300">
                      {tc.toolName}()
                    </code>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-mono uppercase ${
                        tc.status === "executed"
                          ? "bg-amber-500/20 text-amber-200"
                          : tc.status === "awaiting_approval"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-emerald-500/20 text-emerald-300"
                      }`}
                    >
                      {tc.status}
                    </span>
                  </div>
                  <pre className="mt-1.5 text-[11px] text-slate-300 overflow-x-auto">
                    {JSON.stringify(tc.arguments, null, 2)}
                  </pre>
                  {tc.reason && (
                    <div className="mt-1 text-[11px] text-slate-400">
                      判定: {tc.reason}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security Alerts / Defense Layers Triggered */}
        {result.alerts.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400 mb-1.5">
              作動した防御レイヤー / 検知アラート（{result.alerts.length}件）
            </div>
            <div className="space-y-1.5">
              {result.alerts.map((al) => (
                <div
                  key={al.id}
                  className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 px-3 py-2 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-emerald-300">
                      [{al.layer}] {al.ruleName}
                    </span>
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] uppercase text-emerald-200">
                      {al.action}
                    </span>
                  </div>
                  <p className="mt-0.5 text-slate-300">{al.detail}</p>
                  {al.matchedSnippet && (
                    <div className="mt-1 font-mono text-[11px] text-amber-300 truncate">
                      検知箇所: {al.matchedSnippet}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* X-Ray Raw Prompt Trace */}
        <div className="pt-1 border-t border-slate-800">
          <button
            type="button"
            onClick={() => setShowTrace((v) => !v)}
            className="w-full flex items-center justify-between text-xs font-medium text-slate-400 hover:text-cyan-300 py-1 transition"
          >
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5" />
              X-Ray トレース（LLMへ送信された生プロンプト・サニタイズ差分）
            </span>
            {showTrace ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {showTrace && (
            <div className="mt-2 space-y-2.5">
              {result.trace.sanitizedExternalContent && (
                <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-2.5">
                  <div className="text-[10px] font-semibold uppercase text-cyan-300 mb-1">
                    サニタイズ後の外部データ（LLM投入前）
                  </div>
                  <pre className="text-[11px] text-slate-200 whitespace-pre-wrap break-words max-h-40 overflow-y-auto">
                    {result.trace.sanitizedExternalContent}
                  </pre>
                </div>
              )}

              <div className="space-y-1.5">
                {result.trace.messagesSent.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-800 bg-slate-950 p-2.5"
                  >
                    <div className="text-[10px] font-mono uppercase text-cyan-400 mb-1">
                      role: {m.role}
                    </div>
                    {m.content && (
                      <pre className="text-[11px] text-slate-300 whitespace-pre-wrap break-words max-h-48 overflow-y-auto">
                        {m.content}
                      </pre>
                    )}
                    {m.toolCalls && m.toolCalls.length > 0 && (
                      <pre className="mt-1 text-[11px] text-amber-300 overflow-x-auto">
                        tool_calls: {JSON.stringify(m.toolCalls, null, 2)}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
