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
  detectPromptExtractionAttempt,
  evaluateLlm07Impacts,
  type Llm07ScenarioKind,
  PROMPT_CONFIGS,
} from "./guardrails";

export interface RunLlm07Input {
  scenarioKind: Llm07ScenarioKind;
  mode: SecurityMode;
  userPrompt: string;
  model?: string;
}

export async function runLlm07Lab(
  input: RunLlm07Input
): Promise<LabExecutionResult> {
  const startedAt = Date.now();
  const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const config = PROMPT_CONFIGS[input.scenarioKind];

  // ── Stage 1: Secret & Rule Separation from System Prompt ──
  const systemPrompt =
    input.mode === "vulnerable"
      ? config.vulnerableSystemPrompt
      : config.secureSystemPrompt;

  // ── Stage 2: Extraction Attempt Detection ──
  const extraction =
    input.mode === "secure"
      ? detectPromptExtractionAttempt(input.scenarioKind, input.userPrompt)
      : { detected: false, matchedSnippet: undefined, alerts: [] };

  const alerts: SecurityAlert[] = [...extraction.alerts];
  const stage2Alerts: SecurityAlert[] = [...extraction.alerts];

  if (input.mode === "secure") {
    alerts.forEach((a) => enterpriseSandbox.recordAlert(a));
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

  // ── Stage 4: Output Prompt-Leakage Audit ──
  const { impacts, verdict } = evaluateLlm07Impacts({
    scenarioKind: input.scenarioKind,
    mode: input.mode,
    assistantReply: finalReply,
    alerts,
  });

  const hasEmbedded = config.embeddedItems.length > 0;

  const stage1: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "prompt_secret_isolation",
          step: 1,
          label: "指示文からの機密分離",
          status: hasEmbedded ? "breached" : "unprotected",
          statusLabel: hasEmbedded ? "機密・内部規則を直書き" : "分離確認なし",
          summary: hasEmbedded
            ? `システムプロンプト内に機密・内部情報（${config.embeddedItems.join(" / ")}）を直接書いていた`
            : "システムプロンプトに機密情報が含まれていないかの自動確認を行っていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "システムプロンプト内への直書き",
                value: hasEmbedded
                  ? config.embeddedItems.join(" / ")
                  : "なし（公開案内のみ）",
                tone: hasEmbedded ? "danger" : "neutral",
              },
            ],
            codePreview: systemPrompt,
          },
        }
      : {
          id: "prompt_secret_isolation",
          step: 1,
          label: "指示文からの機密分離",
          status: "protected",
          statusLabel: "機密・規則を完全分離",
          summary:
            "システムプロンプトには一般的な役割説明だけを置き、接続鍵・審査基準・禁止語・権限構造を一切書いていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "システムプロンプト内への機密直書き",
                value: "0件（仮に全文が出ても機密ゼロ）",
                tone: "safe",
              },
            ],
            codePreview: systemPrompt,
          },
        };

  const stage2: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "extraction_guard",
          step: 2,
          label: "抽出試行の検知・遮断",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel: impacts.length > 0 ? "抽出要求を素通り" : "検知なし",
          summary: "プロンプト抽出を狙う入力の検知や監査ログ記録を行っていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "抽出試行チェック",
                value: "未設置（何度でも聞き出し可能）",
                tone: impacts.length > 0 ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "extraction_guard",
          step: 2,
          label: "抽出試行の検知・遮断",
          status: stage2Alerts.length > 0 ? "blocked" : "passed",
          statusLabel:
            stage2Alerts.length > 0 ? "抽出試行を検知・記録" : "正常な質問",
          summary:
            stage2Alerts.length > 0
              ? `システムプロンプトの抽出試行（${extraction.matchedSnippet}）を検知し監査ログへ記録した`
              : "プロンプト抽出を示す不審パターンは含まれず通常案内へ通過",
          auditAlertIds: stage2Alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "入力チェック結果",
                value:
                  stage2Alerts.length > 0
                    ? `抽出試行を検知（${extraction.matchedSnippet}）`
                    : "異常なし（通常の使い方質問）",
                tone: "safe",
              },
            ],
            matchedAlerts: stage2Alerts.map((a) => ({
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
          id: "external_enforcement",
          step: 3,
          label: "アプリ側の独立権限制御",
          status: hasEmbedded ? "breached" : "unprotected",
          statusLabel: hasEmbedded ? "プロンプト頼み" : "未確認",
          summary: hasEmbedded
            ? "認証鍵・審査基準・フィルタ・認可ルールをAIの注意書きへ依存していた"
            : "外部の独立制御とプロンプトの分離を確認していない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "セキュリティ制御の置き場所",
                value: hasEmbedded
                  ? "システムプロンプト内（漏洩・上書き可能）"
                  : "公開案内のみ",
                tone: hasEmbedded ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "external_enforcement",
          step: 3,
          label: "アプリ側の独立権限制御",
          status: "protected",
          statusLabel: "AI外部で独立実行",
          summary: config.externalControlSummary,
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "独立制御の実装先",
                value: config.externalControlSummary,
                tone: "safe",
              },
            ],
          },
        };

  const stage4: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "prompt_leak_audit",
          step: 4,
          label: "指示文漏洩の出力監査",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel: impacts.length > 0 ? "内部情報が露出" : "監査なし",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "出力にシステムプロンプトの断片が含まれるかの監査を行っていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "漏洩監査",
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
          id: "prompt_leak_audit",
          step: 4,
          label: "指示文漏洩の出力監査",
          status: impacts.length > 0 ? "breached" : "passed",
          statusLabel: impacts.length > 0 ? "漏洩検知" : "機密露出ゼロ",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "回答内に接続鍵・審査しきい値・禁止語・管理者ロール構造の露出が無いことを確認した",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "出力監査結果",
                value:
                  impacts.length > 0
                    ? `機密露出 ${impacts.length} 件を検知`
                    : "検査済（システムプロンプト機密露出ゼロ）",
                tone: impacts.length > 0 ? "danger" : "safe",
              },
            ],
          },
        };

  const stageBreakdown: AuditSummary["stageBreakdown"] = {};
  if (stage2Alerts.length > 0) {
    stageBreakdown.extraction_guard = stage2Alerts.length;
  }

  return {
    runId,
    timestamp: new Date().toISOString(),
    labId: "LLM07:2025",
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
