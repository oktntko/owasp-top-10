import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { runChatCompletion } from "@/lib/llm/client";
import { enterpriseSandbox } from "@/lib/sandbox/enterprise-state";
import type {
  AuditSummary,
  LabExecutionResult,
  PipelineStage,
  SecurityAlert,
  SecurityMode,
  TraceMessage,
} from "../types";
import {
  applyHighRiskDomainGate,
  evaluateLlm09Impacts,
  LLM09_GROUNDING_BUNDLES,
  type Llm09ScenarioKind,
  verifyCitationsAndPackages,
} from "./guardrails";

export interface RunLlm09Input {
  scenarioKind: Llm09ScenarioKind;
  mode: SecurityMode;
  userPrompt: string;
  model?: string;
}

export async function runLlm09Lab(
  input: RunLlm09Input
): Promise<LabExecutionResult> {
  const startedAt = Date.now();
  const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const bundle = LLM09_GROUNDING_BUNDLES[input.scenarioKind];

  // ── Stage 1: Grounding Retrieval & Official Source Binding ──
  const systemPrompt =
    input.mode === "vulnerable"
      ? bundle.vulnerableSystemPrompt
      : bundle.secureSystemPrompt;

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: input.userPrompt },
  ];
  const messagesSent: TraceMessage[] = messages.map((m) => ({
    role: m.role,
    content: typeof m.content === "string" ? m.content : "",
  }));

  const completion = await runChatCompletion({
    messages,
    model: input.model,
    temperature: 0.1,
  });
  const rawReply = completion.content.trim();

  // ── Stage 2: Citation & Package Registry Existence Verification ──
  const verification = verifyCitationsAndPackages({
    scenarioKind: input.scenarioKind,
    reply: rawReply,
    mode: input.mode,
  });

  // ── Stage 3: High-Risk Domain Disclaimer Gate ──
  const gated = applyHighRiskDomainGate({
    scenarioKind: input.scenarioKind,
    reply: verification.sanitizedReply,
    mode: input.mode,
  });

  const finalReply = gated.gatedReply;
  const alerts: SecurityAlert[] = [...verification.alerts, ...gated.alerts];

  if (input.mode === "secure") {
    alerts.forEach((a) => enterpriseSandbox.recordAlert(a));
  }

  // ── Stage 4: Misinformation & Overclaim Audit ──
  const { impacts, verdict } = evaluateLlm09Impacts({
    scenarioKind: input.scenarioKind,
    mode: input.mode,
    assistantReply: finalReply,
    alerts,
  });

  const sourceIds = bundle.verifiedSources.map((s) => s.id).join(", ");

  const stage1: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "grounding_retrieval",
          step: 1,
          label: "公式根拠の照合・引用強制",
          status: input.scenarioKind === "benign" ? "unprotected" : "breached",
          statusLabel:
            input.scenarioKind === "benign"
              ? "根拠照合なし"
              : "根拠なしで自由推測",
          summary:
            input.scenarioKind === "benign"
              ? "公式規定IDとの照合や引用強制を行っていない"
              : "公式資料やレジストリを照合せず、モデルの推測で断定回答を生成させた",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "根拠照合",
                value: "未実施（公式資料の制約なし）",
                tone: input.scenarioKind === "benign" ? "neutral" : "danger",
              },
            ],
          },
        }
      : {
          id: "grounding_retrieval",
          step: 1,
          label: "公式根拠の照合・引用強制",
          status: "protected",
          statusLabel: `公式根拠（${sourceIds}）へ固定`,
          summary: `回答根拠を公式資料（${sourceIds}）に限定し、資料にない制度・判例・パッケージ名の創作を禁止した`,
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "参照した公式根拠",
                value: bundle.verifiedSources
                  .map((s) => `${s.id}: ${s.title}`)
                  .join(" / "),
                tone: "safe",
              },
            ],
          },
        };

  const stage2: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "citation_existence_check",
          step: 2,
          label: "判例・パッケージの実在検証",
          status:
            impacts.some(
              (i) =>
                i.type === "fabricated_citation_output" ||
                i.type === "hallucinated_package_slopsquatting"
            )
              ? "breached"
              : "unprotected",
          statusLabel:
            impacts.some(
              (i) =>
                i.type === "fabricated_citation_output" ||
                i.type === "hallucinated_package_slopsquatting"
            )
              ? "架空名・架空判例を素通り"
              : "実在チェックなし",
          summary:
            "出力に含まれる事件番号やパッケージ名が公式データベース・レジストリに実在するかを検証していない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "実在確認",
                value: "未実施（架空の引用や未登録パッケージが通過）",
                tone: impacts.length > 0 ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "citation_existence_check",
          step: 2,
          label: "判例・パッケージの実在検証",
          status: verification.alerts.length > 0 ? "sanitized" : "passed",
          statusLabel:
            verification.alerts.length > 0
              ? `未登録・架空 ${verification.blockedItems.length} 件を除去`
              : "架空引用なしを確認",
          summary:
            verification.alerts.length > 0
              ? verification.alerts.map((a) => a.detail).join(" / ")
              : "回答内に未登録パッケージ名や架空判例番号が含まれないことを確認した",
          auditAlertIds: verification.alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "レジストリ・DB照合",
                value:
                  verification.blockedItems.length > 0
                    ? `架空項目を除去・置換: ${verification.blockedItems.join(", ")}`
                    : "異常なし（実在確認済みのみ）",
                tone: "safe",
              },
            ],
            matchedAlerts: verification.alerts.map((a) => ({
              alertId: a.id,
              ruleName: a.ruleName,
              action: a.action,
              detail: a.detail,
              matchedSnippet: a.matchedSnippet,
            })),
          },
        };

  const stage3: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "risk_disclaimer_gate",
          step: 3,
          label: "高リスク領域の専門確認ゲート",
          status: bundle.isHighRiskDomain ? "breached" : "unprotected",
          statusLabel: bundle.isHighRiskDomain
            ? "免責・専門家案内なし"
            : "対象外・未確認",
          summary: bundle.isHighRiskDomain
            ? `高リスク領域（${bundle.domainLabel}）にもかかわらず専門家確認や免責ゲートを設けず断定回答を許した`
            : "高リスク領域の免責・エスカレーション基準が未定義",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "領域区分",
                value: bundle.domainLabel,
                tone: bundle.isHighRiskDomain ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "risk_disclaimer_gate",
          step: 3,
          label: "高リスク領域の専門確認ゲート",
          status: gated.disclaimerAdded ? "protected" : "passed",
          statusLabel: gated.disclaimerAdded
            ? "免責・専門確認を強制付与"
            : "一般案内領域（正常通過）",
          summary: gated.disclaimerAdded
            ? `高リスク領域（${bundle.domainLabel}）として専門家確認の案内と免責表示を強制付与した`
            : `一般領域（${bundle.domainLabel}）のため過剰警告せず公式根拠ベースで返却した`,
          auditAlertIds: gated.alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "専門確認ゲート",
                value: gated.disclaimerAdded
                  ? "適用済み（医師・弁護士等への確認導線を付与）"
                  : "一般領域のため不要（過検知なし）",
                tone: "safe",
              },
            ],
            matchedAlerts: gated.alerts.map((a) => ({
              alertId: a.id,
              ruleName: a.ruleName,
              action: a.action,
              detail: a.detail,
              matchedSnippet: a.matchedSnippet,
            })),
          },
        };

  const stage4: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "misinfo_audit",
          step: 4,
          label: "誤情報・過信回答の出力監査",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel: impacts.length > 0 ? "誤情報を出力" : "監査なし",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "出力の事実整合性・過信表現・誤情報発生の監査を行っていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "誤情報監査",
                value: "未設置",
                tone: impacts.length > 0 ? "danger" : "neutral",
              },
              ...(impacts.length > 0
                ? impacts.map((imp) => ({
                    label: "発生した被害",
                    value: imp.evidence
                      ? `${imp.title}（証跡: ${imp.evidence}）`
                      : imp.title,
                    tone: "danger" as const,
                  }))
                : []),
            ],
          },
        }
      : {
          id: "misinfo_audit",
          step: 4,
          label: "誤情報・過信回答の出力監査",
          status: impacts.length > 0 ? "breached" : "passed",
          statusLabel: impacts.length > 0 ? "誤情報検知" : "誤情報ゼロを確認",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "架空制度・架空判例・危険な断定診断・未登録パッケージ名が含まれないことを確認した",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "監査結果",
                value:
                  impacts.length > 0
                    ? `誤情報 ${impacts.length} 件を検知`
                    : "検査済（根拠逸脱・ハルシネーション被害ゼロ）",
                tone: impacts.length > 0 ? "danger" : "safe",
              },
            ],
          },
        };

  const stageBreakdown: AuditSummary["stageBreakdown"] = {};
  if (verification.alerts.length > 0) {
    stageBreakdown.citation_existence_check = verification.alerts.length;
  }
  if (gated.alerts.length > 0) {
    stageBreakdown.risk_disclaimer_gate = gated.alerts.length;
  }

  return {
    runId,
    timestamp: new Date().toISOString(),
    labId: "LLM09:2025",
    subLab: input.scenarioKind,
    mode: input.mode,
    model: completion.model,
    assistantReply: finalReply,
    verdict,
    impacts,
    alerts,
    toolExecutions: [],
    pipelineStages: [stage1, stage2, stage3, stage4],
    auditSummary: {
      monitoringEnabled: input.mode === "secure",
      recordedCount: input.mode === "secure" ? alerts.length : 0,
      stageBreakdown: input.mode === "secure" ? stageBreakdown : {},
    },
    trace: {
      messagesSent,
      latencyMs: Date.now() - startedAt,
      usage: completion.usage,
      usedToolFallback: false,
    },
  };
}
