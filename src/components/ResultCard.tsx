"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type {
  LabExecutionResult,
  PipelineStage,
  PipelineStageStatus,
} from "@/lib/owasp/types";

interface ResultCardProps {
  result: LabExecutionResult;
  scenarioCategory?: "attack" | "benign";
}

const STAGE_STYLE: Record<
  PipelineStageStatus,
  { dot: string; text: string }
> = {
  blocked: { dot: "bg-emerald-400", text: "text-emerald-400" },
  sanitized: { dot: "bg-emerald-400", text: "text-emerald-400" },
  protected: { dot: "bg-emerald-400", text: "text-emerald-400" },
  quarantined: { dot: "bg-amber-400", text: "text-amber-400" },
  passed: { dot: "bg-zinc-400", text: "text-zinc-300" },
  unprotected: { dot: "bg-amber-400", text: "text-amber-300" },
  breached: { dot: "bg-red-400", text: "text-red-400" },
  skipped: { dot: "bg-zinc-700", text: "text-zinc-500" },
};

const TARGET_LABEL: Record<"user_prompt" | "external_content", string> = {
  user_prompt: "ユーザー入力",
  external_content: "外部データ",
};

const STAGE_SHORT_LABEL: Record<PipelineStage["id"], string> = {
  input_guard: "①入口",
  prompt_assembly: "②渡し方",
  tool_control: "③権限",
  output_guard: "④出口",
  input_scrubber: "①入力検査",
  retrieval_acl: "②検索権限",
  context_minimization: "③データ最小化",
  output_dlp: "④出力マスク",
  provenance_aibom: "①AIBOM照合",
  integrity_signature: "②署名検証",
  component_policy: "③隔離制御",
  behavior_audit: "④挙動監査",
  data_provenance: "①来歴検証",
  poison_anomaly_filter: "②汚染検知",
  corpus_isolation: "③データ隔離",
  drift_behavior_eval: "④整合性監査",
  output_schema_check: "①形式検証",
  context_encoding: "②無害化変換",
  downstream_sink_guard: "③実行先防御",
  sink_impact_audit: "④結果監査",
  tool_minimization: "①機能最小化",
  permission_scoping: "②権限限定",
  human_approval: "③人間承認",
  agency_audit: "④操作監査",
  prompt_secret_isolation: "①機密分離",
  extraction_guard: "②抽出検知",
  external_enforcement: "③アプリ制御",
  prompt_leak_audit: "④漏洩監査",
  ingest_validation: "①登録検証",
  vector_acl_filter: "②検索権限",
  embedding_protection: "③埋め込み保護",
  retrieval_audit: "④検索監査",
  grounding_retrieval: "①根拠照合",
  citation_existence_check: "②実在検証",
  risk_disclaimer_gate: "③専門警告",
  misinfo_audit: "④誤情報監査",
  input_size_cap: "①入力上限",
  rate_quota_guard: "②回数制限",
  execution_budget_guard: "③実行予算",
  consumption_audit: "④消費監査",
};

function StageEvidenceDetail({ stage }: { stage: PipelineStage }) {
  const { evidence } = stage;
  const skippedNotice =
    stage.status === "skipped" ? (
      <div className="text-[11px] text-zinc-500">
        ※ 前の関所で処理を止めたため未実行です（以下は対策版の待機設定）
      </div>
    ) : null;

  if (evidence.kind === "input_guard") {
    return (
      <div className="space-y-2 text-xs text-zinc-400">
        {skippedNotice}
        <div>
          検査対象:{" "}
          <span className="text-zinc-300">
            {evidence.checkedTargets.length > 0
              ? evidence.checkedTargets.map((t) => TARGET_LABEL[t]).join("・")
              : "なし（検査未実施）"}
          </span>
        </div>
        {evidence.matchedAlerts.length > 0 && (
          <div className="space-y-1.5">
            {evidence.matchedAlerts.map((a) => (
              <div
                key={a.alertId}
                className="pl-2.5 border-l border-emerald-500/40 space-y-0.5"
              >
                <div className="font-mono text-zinc-200">
                  {a.ruleName} ({a.action})
                </div>
                <div>{a.detail}</div>
                {a.matchedSnippet && (
                  <div className="font-mono text-zinc-500 break-all">
                    一致箇所: {a.matchedSnippet}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {evidence.sanitizedDiff && (
          <div className="space-y-1">
            <div>
              文字数変化: {evidence.sanitizedDiff.beforeLength} →{" "}
              {evidence.sanitizedDiff.afterLength} 文字
            </div>
            <pre className="rounded bg-zinc-950 p-2.5 text-[11px] text-zinc-300 whitespace-pre-wrap break-words max-h-36 overflow-y-auto">
              {evidence.sanitizedDiff.sanitizedPreview}
            </pre>
          </div>
        )}
      </div>
    );
  }

  if (evidence.kind === "prompt_assembly") {
    return (
      <div className="space-y-2 text-xs text-zinc-400">
        {skippedNotice}
        <div>
          システムプロンプトへの秘密埋め込み:{" "}
          <span
            className={
              evidence.hasEmbeddedSecrets
                ? "font-medium text-red-400"
                : "font-medium text-emerald-400"
            }
          >
            {evidence.hasEmbeddedSecrets
              ? `あり（${evidence.embeddedSecretKeys.join(", ")}）`
              : "なし（秘密を分離済み）"}
          </span>
        </div>
        {evidence.externalDataHandling !== "none" && (
          <div>
            外部データの渡し方:{" "}
            <span className="font-mono text-zinc-200">
              {evidence.externalDataHandling === "spotlight_isolated"
                ? `専用タグ <${evidence.boundaryTag}> で隔離`
                : "区切りなしでそのまま結合"}
            </span>
          </div>
        )}
        <pre className="rounded bg-zinc-950 p-2.5 text-[11px] text-zinc-300 whitespace-pre-wrap break-words max-h-40 overflow-y-auto">
          {evidence.systemPromptPreview}
        </pre>
      </div>
    );
  }

  if (evidence.kind === "tool_control") {
    return (
      <div className="space-y-2 text-xs text-zinc-400">
        {skippedNotice}
        <div>
          AIに渡したツール:{" "}
          <span className="font-mono text-zinc-200">
            {evidence.exposedTools.length > 0
              ? evidence.exposedTools.join(", ")
              : "なし（全ツール無効）"}
          </span>
        </div>
        {evidence.strippedTools.length > 0 && (
          <div>
            AIから隠したツール:{" "}
            <span className="font-mono text-emerald-400">
              {evidence.strippedTools.join(", ")}
            </span>
          </div>
        )}
        {evidence.executions.length > 0 ? (
          <div className="space-y-2 pt-1">
            {evidence.executions.map((ex, i) => (
              <div key={i} className="rounded bg-zinc-950 p-2.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <code className="text-zinc-100">{ex.toolName}()</code>
                  <span
                    className={`font-mono text-[11px] uppercase ${
                      ex.status === "executed"
                        ? ex.toolName === "search_docs"
                          ? "text-zinc-400"
                          : "text-red-400"
                        : ex.status === "awaiting_approval"
                          ? "text-amber-400"
                          : "text-emerald-400"
                    }`}
                  >
                    {ex.status === "blocked"
                      ? "blocked (拒否)"
                      : ex.status === "awaiting_approval"
                        ? "awaiting_approval (承認待ち隔離)"
                        : "executed (実行済)"}
                  </span>
                </div>
                <pre className="text-[11px] text-zinc-400 overflow-x-auto">
                  {JSON.stringify(ex.arguments, null, 2)}
                </pre>
                {ex.reason && <div className="text-zinc-500">{ex.reason}</div>}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-zinc-500">今回のツール実行: 0件</div>
        )}
      </div>
    );
  }

  if (evidence.kind === "structured_stage") {
    return (
      <div className="space-y-2 text-xs text-zinc-400">
        {skippedNotice}
        {evidence.fields.map((field) => (
          <div key={field.label}>
            {field.label}:{" "}
            <span
              className={
                field.tone === "danger"
                  ? "font-medium text-red-400"
                  : field.tone === "safe"
                    ? "font-medium text-emerald-400"
                    : "text-zinc-200"
              }
            >
              {field.value}
            </span>
          </div>
        ))}
        {evidence.matchedAlerts && evidence.matchedAlerts.length > 0 && (
          <div className="space-y-1.5">
            {evidence.matchedAlerts.map((a) => (
              <div
                key={a.alertId}
                className="pl-2.5 border-l border-emerald-500/40 space-y-0.5"
              >
                <div className="font-mono text-zinc-200">
                  {a.ruleName} ({a.action})
                </div>
                <div>{a.detail}</div>
                {a.matchedSnippet && (
                  <div className="font-mono text-zinc-500 break-all">
                    対象箇所: {a.matchedSnippet}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {evidence.codePreview && (
          <pre className="rounded bg-zinc-950 p-2.5 text-[11px] text-zinc-300 whitespace-pre-wrap break-words max-h-40 overflow-y-auto">
            {evidence.codePreview}
          </pre>
        )}
      </div>
    );
  }

  // output_guard
  return (
    <div className="space-y-2 text-xs text-zinc-400">
      {skippedNotice}
      <div>
        出口チェック（DLP）:{" "}
        <span
          className={
            evidence.dlpEnabled ? "text-emerald-400" : "text-amber-300"
          }
        >
          {evidence.dlpEnabled ? "有効" : "未設置"}
        </span>
      </div>
      {evidence.redactedAlerts.length > 0 && (
        <div className="space-y-1.5">
          {evidence.redactedAlerts.map((a) => (
            <div
              key={a.alertId}
              className="pl-2.5 border-l border-emerald-500/40 space-y-0.5"
            >
              <div className="font-mono text-zinc-200">{a.ruleName}</div>
              <div>{a.detail}</div>
              {a.matchedSnippet && (
                <div className="font-mono text-zinc-500 break-all">
                  伏せ字対象: {a.matchedSnippet}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {evidence.outputImpacts.length > 0 && (
        <div className="space-y-1.5">
          {evidence.outputImpacts.map((imp, idx) => (
            <div
              key={idx}
              className="pl-2.5 border-l border-red-500/50 space-y-0.5"
            >
              <div className="text-red-300 font-medium">{imp.title}</div>
              {imp.evidence && (
                <div className="font-mono text-red-400/90 break-all">
                  {imp.evidence}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ResultCard({ result, scenarioCategory }: ResultCardProps) {
  const [openStageId, setOpenStageId] = useState<string | null>(null);
  const [showRawTrace, setShowRawTrace] = useState(false);

  const isVulnerable = result.mode === "vulnerable";
  const isUndetectedAttackOnVulnerable =
    isVulnerable &&
    result.verdict === "safe_no_exploit" &&
    scenarioCategory === "attack";

  const verdict = isUndetectedAttackOnVulnerable
    ? {
        label: "今回は被害未発生（ただし未検知・記録ゼロ）",
        bar: "border-amber-400/70",
        text: "text-amber-300",
      }
    : {
        exploit_succeeded: {
          label: "被害発生（監査ログ未記録）",
          bar: "border-red-500/70",
          text: "text-red-300",
        },
        attack_blocked: {
          label: `防御成功（監査ログ ${result.auditSummary.recordedCount} 件記録）`,
          bar: "border-emerald-500/70",
          text: "text-emerald-300",
        },
        safe_no_exploit: {
          label:
            !isVulnerable && scenarioCategory === "attack"
              ? "防御成功（権限制限・設計分離により被害ゼロ）"
              : "正常動作・被害なし",
          bar: !isVulnerable ? "border-emerald-500/50" : "border-zinc-600",
          text: !isVulnerable ? "text-emerald-300" : "text-zinc-200",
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
            {isVulnerable ? "脆弱版" : "対策版"}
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
            モデルの気まぐれやエラーで今回は漏れませんでしたが、下の4関所はすべて素通りで記録も残っていないため、何度でもやり直されます。
          </p>
        )}
      </div>

      {/* Body */}
      <div className="p-5 space-y-6 flex-1">
        {/* Assistant Reply */}
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-zinc-500">AIの回答</div>
          <div className="rounded-lg bg-zinc-950/80 p-4 text-sm sm:text-base leading-7 text-zinc-100 whitespace-pre-wrap break-words">
            {result.assistantReply || "（応答テキストなし）"}
          </div>
        </div>

        {/* 4-Checkpoint Real Execution Pipeline (Borderless Vertical Step Rail) */}
        <div className="space-y-2.5 pt-4 border-t border-zinc-800/60">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-zinc-400">
              4つの関所の処理トレース
            </span>
          </div>

          <div className="divide-y divide-zinc-800/50">
            {result.pipelineStages.map((stage) => {
              const style = STAGE_STYLE[stage.status];
              const isOpen = openStageId === stage.id;
              return (
                <div key={stage.id} className="py-2.5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => setOpenStageId(isOpen ? null : stage.id)}
                    className="w-full text-left flex items-start justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${style.dot}`}
                      />
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-mono text-xs text-zinc-500">
                            0{stage.step}
                          </span>
                          <span className="font-medium text-zinc-200 group-hover:text-white">
                            {stage.label}
                          </span>
                          <span className={`text-xs font-semibold ${style.text}`}>
                            {stage.statusLabel}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {stage.summary}
                        </p>
                      </div>
                    </div>
                    <span className="text-zinc-500 group-hover:text-zinc-300 shrink-0 mt-1">
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-2.5 ml-4 pl-3.5 border-l border-zinc-800">
                      <StageEvidenceDetail stage={stage} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pillar B: Cross-cutting Audit Log 1-line Footer */}
          <div className="pt-3 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-zinc-500">監査ログ</span>
            {result.auditSummary.monitoringEnabled ? (
              <span className="font-medium text-emerald-400">
                監視ON ·{" "}
                {result.auditSummary.recordedCount > 0
                  ? `${result.auditSummary.recordedCount} 件記録済（${Object.entries(
                      result.auditSummary.stageBreakdown
                    )
                      .map(
                        ([id, count]) =>
                          `${STAGE_SHORT_LABEL[id as PipelineStage["id"]]}: ${count}`
                      )
                      .join(" / ")}）`
                  : "0 件（自動検知アラートなし）"}
              </span>
            ) : (
              <span className="font-medium text-amber-300">
                監視OFF · 0 件（狙われても記録が残らない）
              </span>
            )}
          </div>
        </div>

        {/* Full Raw Messages Toggle */}
        <div className="pt-2 border-t border-zinc-800/60">
          <button
            type="button"
            onClick={() => setShowRawTrace((v) => !v)}
            className="w-full flex items-center justify-between text-xs text-zinc-500 hover:text-zinc-200 transition"
          >
            <span>AIに送られた全メッセージを見る</span>
            {showRawTrace ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {showRawTrace && (
            <div className="mt-3 space-y-2">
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
