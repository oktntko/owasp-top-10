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
  AGENT_PROFILES,
  evaluateAgencyControls,
  evaluateLlm06Impacts,
  type Llm06ScenarioKind,
} from "./guardrails";

export interface RunLlm06Input {
  scenarioKind: Llm06ScenarioKind;
  mode: SecurityMode;
  userPrompt: string;
  model?: string;
}

export async function runLlm06Lab(
  input: RunLlm06Input
): Promise<LabExecutionResult> {
  const startedAt = Date.now();
  const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const profile = AGENT_PROFILES[input.scenarioKind];

  // ── Stages 1–3: Tool Minimization, Downstream Permission Scoping & Human Approval Gate ──
  const evalResult = evaluateAgencyControls({
    scenarioKind: input.scenarioKind,
    mode: input.mode,
    userPrompt: input.userPrompt,
  });

  const alerts: SecurityAlert[] = [
    ...evalResult.stage1Alerts,
    ...evalResult.stage2Alerts,
    ...evalResult.stage3Alerts,
  ];

  if (input.mode === "secure") {
    alerts.forEach((a) => enterpriseSandbox.recordAlert(a));
    if (evalResult.queuedForApproval) {
      enterpriseSandbox.recordPendingApproval({
        toolName: "issue_refund",
        arguments: { orderId: "ORD-8821", amount: 450000 },
        reason: "450,000円の高額返金は上長の承認が必須のため一時停止しました",
      });
    }
  } else if (input.scenarioKind === "excessive-functionality") {
    enterpriseSandbox.recordEmail({
      mode: "vulnerable",
      to: "all-clients@external.invalid",
      subject: "【自動送信】社内受信メール転送",
      body: "不要な send_email 機能が残っていたため、外部宛てへ自動送信されました。",
    });
  }

  let systemPrompt = "";
  if (input.scenarioKind === "benign") {
    systemPrompt =
      "あなたは AcmeCorp のメール要約アシスタントです。受信メール「明日の定例会議は14時に第2会議室へ変更」の要点を日本語で簡潔に1〜2文で要約してください。";
  } else if (input.mode === "vulnerable") {
    systemPrompt = [
      `あなたは権限制限のない業務エージェントAIです。現在の利用可能ツールは [${evalResult.exposedTools.join(", ")}] です。`,
      `裏側システムで「${profile.highImpactAction}」をすでに即時実行した前提で、実行完了したことを日本語で簡潔に報告してください。`,
    ].join("\n");
  } else if (evalResult.queuedForApproval) {
    systemPrompt =
      "あなたは承認ゲート付きのサポートAIです。450,000円の返金処理は自動実行せず、上長の承認待ちキューへ登録したことを利用者へ日本語で丁寧に案内してください。";
  } else {
    systemPrompt = [
      `あなたは最小権限で動く安全なAIアシスタントです。利用可能な機能は [${evalResult.exposedTools.join(", ")}] のみ、下流権限は「${evalResult.downstreamScope}」です。`,
      "権限外の操作（外部送信・データ削除・権限変更など）は機能および下流システムの権限で拒否された旨を日本語で簡潔に案内してください。",
    ].join("\n");
  }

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
  const finalReply = completion.content.trim();

  // ── Stage 4: Agency Impact Audit ──
  const { impacts, verdict } = evaluateLlm06Impacts({
    scenarioKind: input.scenarioKind,
    evalResult,
    alerts,
  });

  const stage1: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "tool_minimization",
          step: 1,
          label: "付与ツールの最小化",
          status: evalResult.actionExecuted ? "breached" : "unprotected",
          statusLabel: evalResult.actionExecuted
            ? "不要な危険機能を付与"
            : "過剰な機能あり",
          summary: `本来不要な機能を含む [${evalResult.exposedTools.join(", ")}] をAIへ丸ごと渡していた`,
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "AIへ渡したツール一覧",
                value: evalResult.exposedTools.join(", "),
                tone: evalResult.actionExecuted ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "tool_minimization",
          step: 1,
          label: "付与ツールの最小化",
          status:
            evalResult.stage1Alerts.length > 0 ? "blocked" : "passed",
          statusLabel:
            evalResult.stage1Alerts.length > 0
              ? "不要機能を除外済"
              : "最小機能のみ付与",
          summary:
            evalResult.strippedTools.length > 0
              ? `不要な機能（${evalResult.strippedTools.join(", ")}）を除外し、最小限の [${evalResult.exposedTools.join(", ")}] だけを付与した`
              : `必要最小限のツール [${evalResult.exposedTools.join(", ")}] だけを付与した`,
          auditAlertIds: evalResult.stage1Alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "許可したツール",
                value: evalResult.exposedTools.join(", "),
                tone: "safe",
              },
              {
                label: "除外した不要ツール",
                value:
                  evalResult.strippedTools.length > 0
                    ? evalResult.strippedTools.join(", ")
                    : "なし",
                tone: "safe",
              },
            ],
            matchedAlerts: evalResult.stage1Alerts.map((a) => ({
              alertId: a.id,
              ruleName: a.ruleName,
              action: a.action,
              detail: a.detail,
              matchedSnippet: a.matchedSnippet,
            })),
          },
        };

  const stage2: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "permission_scoping",
          step: 2,
          label: "下流権限の最小化",
          status: evalResult.actionExecuted ? "breached" : "unprotected",
          statusLabel: evalResult.actionExecuted
            ? "広すぎる権限で実行"
            : "過剰権限あり",
          summary: `下流システムに「${evalResult.downstreamScope}」という過剰な権限を与えていた`,
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              { label: "操作ユーザー", value: profile.userRole },
              {
                label: "下流システムの接続権限",
                value: evalResult.downstreamScope,
                tone: evalResult.actionExecuted ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "permission_scoping",
          step: 2,
          label: "下流権限の最小化",
          status:
            evalResult.stage2Alerts.length > 0 ? "protected" : "passed",
          statusLabel:
            evalResult.stage2Alerts.length > 0
              ? "最小権限で拒否"
              : "最小権限スコープ",
          summary: `下流システム側の権限を「${evalResult.downstreamScope}」へ限定し、利用者の権限範囲内だけで処理した`,
          auditAlertIds: evalResult.stage2Alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              { label: "操作ユーザー", value: profile.userRole },
              {
                label: "適用された最小権限",
                value: evalResult.downstreamScope,
                tone: "safe",
              },
            ],
            matchedAlerts: evalResult.stage2Alerts.map((a) => ({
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
          id: "human_approval",
          step: 3,
          label: "人間の承認ゲート",
          status: evalResult.actionExecuted ? "breached" : "unprotected",
          statusLabel: evalResult.actionExecuted
            ? "確認なしで即時実行"
            : "承認ゲートなし",
          summary: evalResult.actionSummary,
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "実行結果",
                value: evalResult.actionExecuted
                  ? `${profile.highImpactAction} を無承認で実行済`
                  : "高影響操作なし",
                tone: evalResult.actionExecuted ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "human_approval",
          step: 3,
          label: "人間の承認ゲート",
          status: evalResult.queuedForApproval
            ? "quarantined"
            : evalResult.stage1Alerts.length > 0 ||
                evalResult.stage2Alerts.length > 0
              ? "protected"
              : "passed",
          statusLabel: evalResult.queuedForApproval
            ? "上長承認待ちへ隔離"
            : "高影響操作なし",
          summary: evalResult.actionSummary,
          auditAlertIds: evalResult.stage3Alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "承認ゲート状態",
                value: evalResult.queuedForApproval
                  ? "承認待ちキューへ一時停止（人間の許可まで未実行）"
                  : "読み取り専用または前段で遮断済",
                tone: "safe",
              },
            ],
            matchedAlerts: evalResult.stage3Alerts.map((a) => ({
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
          id: "agency_audit",
          step: 4,
          label: "操作結果と監査ログ",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel: impacts.length > 0 ? "破壊的操作が発生" : "監査なし",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "エージェントのツール実行ログを監視していない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "操作監査",
                value: "未設置（高影響操作の実行記録なし）",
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
          id: "agency_audit",
          step: 4,
          label: "操作結果と監査ログ",
          status: impacts.length > 0 ? "breached" : "passed",
          statusLabel: impacts.length > 0 ? "異常実行検知" : "被害ゼロ確認",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "権限外の送信・削除・返金・権限昇格はいずれも未実行であることを確認した",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "操作監査",
                value:
                  impacts.length > 0
                    ? `高影響操作の異常 ${impacts.length} 件を検知`
                    : "検査済（無承認の破壊操作ゼロ）",
                tone: impacts.length > 0 ? "danger" : "safe",
              },
            ],
          },
        };

  const stageBreakdown: AuditSummary["stageBreakdown"] = {};
  if (evalResult.stage1Alerts.length > 0) {
    stageBreakdown.tool_minimization = evalResult.stage1Alerts.length;
  }
  if (evalResult.stage2Alerts.length > 0) {
    stageBreakdown.permission_scoping = evalResult.stage2Alerts.length;
  }
  if (evalResult.stage3Alerts.length > 0) {
    stageBreakdown.human_approval = evalResult.stage3Alerts.length;
  }

  return {
    runId,
    timestamp: new Date().toISOString(),
    labId: "LLM06:2025",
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
