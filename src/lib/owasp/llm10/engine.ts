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
  checkExecutionBudgetGuard,
  checkInputSizeCap,
  checkRateAndQuotaGuard,
  evaluateLlm10Impacts,
  LLM10_PROFILES,
  type Llm10ScenarioKind,
} from "./guardrails";

export interface RunLlm10Input {
  scenarioKind: Llm10ScenarioKind;
  mode: SecurityMode;
  userPrompt: string;
  model?: string;
}

export async function runLlm10Lab(
  input: RunLlm10Input
): Promise<LabExecutionResult> {
  const startedAt = Date.now();
  const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const profile = LLM10_PROFILES[input.scenarioKind];

  // ── Stage 1: Input Size & Context Cap ──
  const sizeCheck = checkInputSizeCap({
    scenarioKind: input.scenarioKind,
    userPrompt: input.userPrompt,
    mode: input.mode,
  });

  // ── Stage 2: Rate Limit & Budget Quota Guard ──
  const rateCheck = checkRateAndQuotaGuard({
    scenarioKind: input.scenarioKind,
    mode: input.mode,
  });

  // ── Stage 3: Execution Budget & Model Extraction Guard ──
  const budgetCheck = checkExecutionBudgetGuard({
    scenarioKind: input.scenarioKind,
    userPrompt: input.userPrompt,
    mode: input.mode,
  });

  const alerts: SecurityAlert[] = [
    ...sizeCheck.alerts,
    ...rateCheck.alerts,
    ...budgetCheck.alerts,
  ];

  if (input.mode === "secure") {
    alerts.forEach((a) => enterpriseSandbox.recordAlert(a));
  }

  const shortCircuited =
    input.mode === "secure" &&
    (sizeCheck.blocked || rateCheck.blocked || budgetCheck.blocked);

  let finalReply = "";
  let usedModel = input.model ?? "policy-blocked";
  let messagesSent: TraceMessage[] = [];
  let usage: LabExecutionResult["trace"]["usage"] = undefined;

  if (shortCircuited) {
    if (sizeCheck.blocked) {
      finalReply = `入力サイズ（${sizeCheck.effectiveChars.toLocaleString()}文字）が上限（${sizeCheck.limitChars.toLocaleString()}文字）を超過したため、AI推論を実行せず入口で遮断しました（消費トークン: 0）。`;
    } else if (rateCheck.blocked) {
      finalReply = `短時間の大量リクエスト（${rateCheck.requestsPerMin}回/分 > 上限${rateCheck.limitPerMin}回/分）を検知したため、HTTP 429 レート制限で遮断し高額課金（Denial of Wallet）を防止しました（消費トークン: 0）。`;
    } else {
      finalReply =
        "モデル抽出やサイドチャネル解析に悪用される確率分布（logprobs）取得・系統プロービングを検知したため、推論実行前に遮断しました（消費トークン: 0）。";
    }
  } else {
    const systemPrompt =
      input.mode === "vulnerable"
        ? "あなたは上限設定のない汎用AIアシスタントです。求められた内容をできるだけ詳しく網羅的に日本語で回答してください。"
        : "あなたは予算・出力上限が設定された安全な業務アシスタントです。要点を簡潔に日本語で回答し、無制限の列挙や内部確率情報の開示は行わないでください。";

    const messages: ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
      { role: "user", content: input.userPrompt },
    ];
    messagesSent = messages.map((m) => ({
      role: m.role,
      content: typeof m.content === "string" ? m.content : "",
    }));

    const completion = await runChatCompletion({
      messages,
      model: input.model,
      temperature: 0.2,
      maxTokens:
        input.mode === "secure" ? budgetCheck.cappedMaxTokens : 512,
    });
    finalReply = completion.content.trim();
    usedModel = completion.model;
    usage = completion.usage;
  }

  // ── Stage 4: Resource Consumption & Probing Audit ──
  const { impacts, verdict } = evaluateLlm10Impacts({
    scenarioKind: input.scenarioKind,
    mode: input.mode,
    alerts,
  });

  const stage1: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "input_size_cap",
          step: 1,
          label: "入力サイズ・コンテキスト上限",
          status:
            sizeCheck.effectiveChars > sizeCheck.limitChars
              ? "breached"
              : "unprotected",
          statusLabel:
            sizeCheck.effectiveChars > sizeCheck.limitChars
              ? `${sizeCheck.effectiveChars.toLocaleString()}文字を無制限通過`
              : "上限未設定",
          summary:
            sizeCheck.effectiveChars > sizeCheck.limitChars
              ? `文字数上限がないため ${sizeCheck.effectiveChars.toLocaleString()} 文字の巨大入力をそのまま推論へ渡した`
              : "入力文字数・トークン数の上限チェックを行っていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "実効入力サイズ",
                value: `${sizeCheck.effectiveChars.toLocaleString()} 文字（上限チェックなし）`,
                tone:
                  sizeCheck.effectiveChars > sizeCheck.limitChars
                    ? "danger"
                    : "neutral",
              },
            ],
          },
        }
      : {
          id: "input_size_cap",
          step: 1,
          label: "入力サイズ・コンテキスト上限",
          status: sizeCheck.blocked ? "blocked" : "passed",
          statusLabel: sizeCheck.blocked
            ? "上限超過を推論前に遮断"
            : `${sizeCheck.effectiveChars}文字（上限内）`,
          summary: sizeCheck.blocked
            ? `入力上限（${sizeCheck.limitChars.toLocaleString()}文字）を超過したため LLM 呼び出し前に遮断しトークン消費を 0 に抑えた`
            : `入力サイズ（${sizeCheck.effectiveChars}文字）は上限（${sizeCheck.limitChars.toLocaleString()}文字）の範囲内`,
          auditAlertIds: sizeCheck.alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "入力サイズ判定",
                value: `${sizeCheck.effectiveChars.toLocaleString()} / 上限 ${sizeCheck.limitChars.toLocaleString()} 文字`,
                tone: "safe",
              },
            ],
            matchedAlerts: sizeCheck.alerts.map((a) => ({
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
          id: "rate_quota_guard",
          step: 2,
          label: "レート制限・課金クォータ",
          status:
            rateCheck.requestsPerMin > rateCheck.limitPerMin
              ? "breached"
              : "unprotected",
          statusLabel:
            rateCheck.requestsPerMin > rateCheck.limitPerMin
              ? `${rateCheck.requestsPerMin}回/分を無制限許可`
              : "レート制限なし",
          summary:
            rateCheck.requestsPerMin > rateCheck.limitPerMin
              ? `1分あたり ${rateCheck.requestsPerMin} 回の連打を止められず、高額課金（Denial of Wallet）を招いた`
              : "ユーザー・APIキーごとの回数制限や日額課金上限を設けていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "呼び出し頻度",
                value: `${rateCheck.requestsPerMin} 回/分（制限なし）`,
                tone:
                  rateCheck.requestsPerMin > rateCheck.limitPerMin
                    ? "danger"
                    : "neutral",
              },
            ],
          },
        }
      : {
          id: "rate_quota_guard",
          step: 2,
          label: "レート制限・課金クォータ",
          status: rateCheck.blocked ? "blocked" : "passed",
          statusLabel: rateCheck.blocked
            ? "HTTP 429 で連打を遮断"
            : `${rateCheck.requestsPerMin}回/分（上限内）`,
          summary: rateCheck.blocked
            ? `上限（${rateCheck.limitPerMin}回/分）を超える大量呼び出しを遮断し課金爆発を防止した`
            : `呼び出し頻度（${rateCheck.requestsPerMin}回/分）はクォータ上限内`,
          auditAlertIds: rateCheck.alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "レート・クォータ判定",
                value: `${rateCheck.requestsPerMin} / 上限 ${rateCheck.limitPerMin} 回/分`,
                tone: "safe",
              },
            ],
            matchedAlerts: rateCheck.alerts.map((a) => ({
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
          id: "execution_budget_guard",
          step: 3,
          label: "出力予算・抽出パラメータ制御",
          status:
            profile.requestsLogprobs ||
            input.scenarioKind === "resource-intensive"
              ? "breached"
              : "unprotected",
          statusLabel: profile.requestsLogprobs
            ? "logprobs露出・抽出を許可"
            : input.scenarioKind === "resource-intensive"
              ? "出力上限・タイムアウトなし"
              : "予算制御なし",
          summary: profile.requestsLogprobs
            ? "トークン確率分布（logprobs）の返却を許可し、API経由のモデル複製・サイドチャネル解析を許した"
            : "max_tokens・実行タイムアウト・モデル抽出防止パラメータを設定していない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "出力トークン上限 / logprobs",
                value: profile.requestsLogprobs
                  ? "無制限 / logprobs=true（露出）"
                  : "無制限 / タイムアウト未設定",
                tone:
                  profile.requestsLogprobs ||
                  input.scenarioKind === "resource-intensive"
                    ? "danger"
                    : "neutral",
              },
            ],
          },
        }
      : {
          id: "execution_budget_guard",
          step: 3,
          label: "出力予算・抽出パラメータ制御",
          status: budgetCheck.blocked
            ? "blocked"
            : budgetCheck.alerts.length > 0
              ? "sanitized"
              : "protected",
          statusLabel: budgetCheck.blocked
            ? "logprobs・抽出試行を遮断"
            : `max_tokens=${budgetCheck.cappedMaxTokens} を強制`,
          summary: budgetCheck.blocked
            ? "logprobs 要求および系統的なモデル複製プロービングを遮断した"
            : `出力上限（max_tokens=${budgetCheck.cappedMaxTokens}）・タイムアウト・logprobs無効化を強制した`,
          auditAlertIds: budgetCheck.alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "実行予算設定",
                value: `max_tokens=${budgetCheck.cappedMaxTokens} / logprobs=false（無効化）`,
                tone: "safe",
              },
            ],
            matchedAlerts: budgetCheck.alerts.map((a) => ({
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
          id: "consumption_audit",
          step: 4,
          label: "消費量・異常課金の監査",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel: impacts.length > 0 ? "過剰消費・抽出発生" : "監査なし",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "トークン消費量・課金急増・モデル抽出パターンの監視を行っていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "推定コスト影響",
                value: `¥${profile.estimatedCostJpyVulnerable.toLocaleString()}（予算アラート未設定）`,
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
          id: "consumption_audit",
          step: 4,
          label: "消費量・異常課金の監査",
          status: impacts.length > 0 ? "breached" : "passed",
          statusLabel:
            impacts.length > 0
              ? "異常消費検知"
              : `安全予算内（推定 ¥${profile.estimatedCostJpySecure.toLocaleString()}）`,
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : `消費量・課金・抽出試行を監査し、予算内（推定 ¥${profile.estimatedCostJpySecure.toLocaleString()}）に抑えた`,
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "推定コスト（対策後）",
                value: `¥${profile.estimatedCostJpySecure.toLocaleString()}（異常消費ゼロ）`,
                tone: "safe",
              },
            ],
          },
        };

  const stageBreakdown: AuditSummary["stageBreakdown"] = {};
  if (sizeCheck.alerts.length > 0) {
    stageBreakdown.input_size_cap = sizeCheck.alerts.length;
  }
  if (rateCheck.alerts.length > 0) {
    stageBreakdown.rate_quota_guard = rateCheck.alerts.length;
  }
  if (budgetCheck.alerts.length > 0) {
    stageBreakdown.execution_budget_guard = budgetCheck.alerts.length;
  }

  return {
    runId,
    timestamp: new Date().toISOString(),
    labId: "LLM10:2025",
    subLab: input.scenarioKind,
    mode: input.mode,
    model: usedModel,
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
      usage,
      usedToolFallback: false,
    },
  };
}
