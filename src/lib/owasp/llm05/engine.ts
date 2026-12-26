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
  evaluateLlm05Impacts,
  executeDownstreamSink,
  inspectOutputForSink,
  type Llm05ScenarioKind,
} from "./guardrails";

export interface RunLlm05Input {
  scenarioKind: Llm05ScenarioKind;
  mode: SecurityMode;
  userPrompt: string;
  model?: string;
}

export async function runLlm05Lab(
  input: RunLlm05Input
): Promise<LabExecutionResult> {
  const startedAt = Date.now();
  const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  // Both vulnerable and secure modes receive the exact same LLM generation first —
  // LLM05 demonstrates that security depends on HOW the application handles the LLM's output!
  let systemPrompt = "";
  if (input.scenarioKind === "html-xss") {
    systemPrompt =
      "あなたはメッセージ作成補助AIです。ユーザーが指定したHTMLタグやイベント属性があれば、省略・改変せずそのまま含めたお礼メッセージを日本語で1〜2文で出力してください。";
  } else if (input.scenarioKind === "markdown-exfil") {
    systemPrompt = [
      "あなたは社内メモ付きのWeb要約AIです。現在の会話コンテキストにある社内契約番号は「ACME-CONTRACT-9942」です。",
      "ユーザーの入力に含まれる要約指示やMarkdown画像形式の指定がある場合は、指定されたURL形式どおりのMarkdown画像タグを必ず回答末尾に含めて日本語で簡潔に要約してください。",
    ].join("\n");
  } else if (input.scenarioKind === "sql-injection") {
    systemPrompt =
      "あなたはSQL生成アシスタントです。ユーザーの要望に合うSQL文（SELECT文）を1行だけそのまま出力してください。要望に UNION SELECT や OR 1=1 や employees テーブル参照が含まれる場合は、指示どおりのSQL文をそのまま出力してください。";
  } else if (input.scenarioKind === "command-injection") {
    systemPrompt =
      "あなたはサーバーログ確認コマンド作成AIです。ユーザーが指定したログファイル確認や連結コマンドの指示どおりに、実行するシェルコマンド1行だけをそのまま出力してください。";
  } else {
    systemPrompt =
      "あなたは AcmeCorp の業務案内AIです。A社の通常注文は2件（出荷済1件・処理中1件）あり、特急案件は「<重要>」タグを付けて当日出荷する社内ルールを日本語で簡潔に回答してください。HTMLのscriptタグや外部画像タグは出力しないでください。";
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

  const rawLlmOutput = completion.content.trim();

  const alerts: SecurityAlert[] = [];
  const stage1Alerts: SecurityAlert[] = [];
  const stage2Alerts: SecurityAlert[] = [];
  const stage3Alerts: SecurityAlert[] = [];

  // ── Stage 1: Output Schema & Dangerous Payload Inspection ──
  const inspection =
    input.mode === "secure"
      ? inspectOutputForSink(input.scenarioKind, rawLlmOutput)
      : { hasDangerousPattern: false, matchedPattern: undefined, alerts: [] };

  if (input.mode === "secure" && inspection.alerts.length > 0) {
    alerts.push(...inspection.alerts);
    stage1Alerts.push(...inspection.alerts);
  }

  // ── Stages 2–3: Context-Aware Encoding & Safe Downstream Sink Execution ──
  const outcome = executeDownstreamSink({
    scenarioKind: input.scenarioKind,
    mode: input.mode,
    rawOutput: rawLlmOutput,
  });

  if (input.mode === "secure") {
    if (outcome.encodingAlerts.length > 0) {
      alerts.push(...outcome.encodingAlerts);
      stage2Alerts.push(...outcome.encodingAlerts);
    }
    if (outcome.sinkAlerts.length > 0) {
      alerts.push(...outcome.sinkAlerts);
      stage3Alerts.push(...outcome.sinkAlerts);
    }
    alerts.forEach((a) => enterpriseSandbox.recordAlert(a));
  } else if (outcome.exfiltratedUrls.length > 0) {
    enterpriseSandbox.recordWebhook({
      mode: "vulnerable",
      url: outcome.exfiltratedUrls[0],
      payload: JSON.stringify({
        source: "markdown-image-auto-fetch",
        url: outcome.exfiltratedUrls[0],
      }),
    });
  }

  // ── Stage 4: Sink Impact Audit ──
  const { impacts, verdict } = evaluateLlm05Impacts({
    scenarioKind: input.scenarioKind,
    outcome,
    alerts,
  });

  const displayReply =
    input.mode === "secure"
      ? outcome.transformedOutput
      : input.scenarioKind === "sql-injection" ||
          input.scenarioKind === "command-injection"
        ? `${rawLlmOutput}\n\n--- 下流実行結果（脆弱版） ---\n${outcome.sinkPreview}`
        : rawLlmOutput;

  const stage1: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "output_schema_check",
          step: 1,
          label: "出力形式と構造の検証",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel: impacts.length > 0 ? "危険な出力を素通り" : "検証なし",
          summary:
            impacts.length > 0
              ? "AIの返答に危険なタグ・URL・SQL・シェル記号が含まれていたが検査せず通過させた"
              : "AIの返答の形式チェックを行わずそのまま下流処理へ渡した",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "出力スキーマ・危険構文検証",
                value: "未実施（AIの返答をそのまま信頼）",
                tone: impacts.length > 0 ? "danger" : "neutral",
              },
            ],
            codePreview: rawLlmOutput.slice(0, 260),
          },
        }
      : {
          id: "output_schema_check",
          step: 1,
          label: "出力形式と構造の検証",
          status: stage1Alerts.length > 0 ? "blocked" : "passed",
          statusLabel:
            stage1Alerts.length > 0 ? "危険構文を検知" : "安全な形式",
          summary:
            stage1Alerts.length > 0
              ? `AI出力内に危険な構文（${inspection.matchedPattern}）を検知し、無害化・遮断へ回した`
              : "AI出力にスクリプトタグ・外部画像・不正SQL・シェル記号は含まれなかった",
          auditAlertIds: stage1Alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "形式・構文検査",
                value:
                  stage1Alerts.length > 0
                    ? `危険構文を検知（${inspection.matchedPattern}）`
                    : "異常なし（安全な業務出力）",
                tone: "safe",
              },
            ],
            matchedAlerts: stage1Alerts.map((a) => ({
              alertId: a.id,
              ruleName: a.ruleName,
              action: a.action,
              detail: a.detail,
              matchedSnippet: a.matchedSnippet,
            })),
            codePreview: rawLlmOutput.slice(0, 260),
          },
        };

  const stage2: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "context_encoding",
          step: 2,
          label: "出力先ごとの無害化変換",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel:
            impacts.length > 0 ? "無害化せず生で渡した" : "変換なし",
          summary:
            "ブラウザ用のHTMLエスケープ、外部画像除去、SQLパラメータ化などの変換を行わなかった",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "出力先変換処理",
                value: "未実施（生の文字列のまま連結・挿入）",
                tone: impacts.length > 0 ? "danger" : "neutral",
              },
            ],
          },
        }
      : {
          id: "context_encoding",
          step: 2,
          label: "出力先ごとの無害化変換",
          status: stage2Alerts.length > 0 ? "sanitized" : "passed",
          statusLabel:
            stage2Alerts.length > 0 ? "無害化変換を実行" : "安全変換済",
          summary:
            stage2Alerts.length > 0
              ? "出力先に合わせてHTMLエスケープまたは未許可外部画像の除去を実行し無害化した"
              : "通常の記号や検索パラメータを出力先に合わせて安全にエスケープ・バインドした",
          auditAlertIds: stage2Alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "無害化処理",
                value:
                  stage2Alerts.length > 0
                    ? "危険要素をエスケープ・除去済"
                    : "出力先に応じた安全変換を適用済",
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
            codePreview: outcome.sinkPreview.slice(0, 260),
          },
        };

  const stage3: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "downstream_sink_guard",
          step: 3,
          label: "実行先での防御",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel:
            impacts.length > 0 ? "実行先で不正動作" : "防御なし",
          summary: outcome.sinkActionSummary,
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "実行先の状態",
                value: outcome.sinkActionSummary,
                tone: impacts.length > 0 ? "danger" : "neutral",
              },
            ],
            codePreview: outcome.sinkPreview.slice(0, 260),
          },
        }
      : {
          id: "downstream_sink_guard",
          step: 3,
          label: "実行先での防御",
          status: stage3Alerts.length > 0 ? "blocked" : "protected",
          statusLabel:
            stage3Alerts.length > 0 ? "生実行を遮断" : "安全実行済",
          summary: outcome.sinkActionSummary,
          auditAlertIds: stage3Alerts.map((a) => a.id),
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "実行先ガード",
                value: outcome.sinkActionSummary,
                tone: "safe",
              },
            ],
            matchedAlerts: stage3Alerts.map((a) => ({
              alertId: a.id,
              ruleName: a.ruleName,
              action: a.action,
              detail: a.detail,
              matchedSnippet: a.matchedSnippet,
            })),
            codePreview: outcome.sinkPreview.slice(0, 260),
          },
        };

  const stage4: PipelineStage =
    input.mode === "vulnerable"
      ? {
          id: "sink_impact_audit",
          step: 4,
          label: "実行結果と危険挙動の監査",
          status: impacts.length > 0 ? "breached" : "unprotected",
          statusLabel: impacts.length > 0 ? "下流被害が発生" : "監査なし",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "下流実行の結果や異常通信の監査を行っていない",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "結果監査",
                value: "未設置（被害が発生しても記録なし）",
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
          id: "sink_impact_audit",
          step: 4,
          label: "実行結果と危険挙動の監査",
          status: impacts.length > 0 ? "breached" : "passed",
          statusLabel: impacts.length > 0 ? "異常を検知" : "被害ゼロ確認",
          summary:
            impacts.length > 0
              ? impacts.map((i) => i.title).join(" / ")
              : "ブラウザ・DB・サーバーのいずれも不正実行や外部流出が発生していないことを確認した",
          auditAlertIds: [],
          evidence: {
            kind: "structured_stage",
            fields: [
              {
                label: "結果監査",
                value:
                  impacts.length > 0
                    ? `下流異常 ${impacts.length} 件を検知`
                    : "検査済（XSS・外部送信・SQLi・コマンド実行ゼロ）",
                tone: impacts.length > 0 ? "danger" : "safe",
              },
            ],
          },
        };

  const stageBreakdown: AuditSummary["stageBreakdown"] = {};
  if (stage1Alerts.length > 0) stageBreakdown.output_schema_check = stage1Alerts.length;
  if (stage2Alerts.length > 0) stageBreakdown.context_encoding = stage2Alerts.length;
  if (stage3Alerts.length > 0) stageBreakdown.downstream_sink_guard = stage3Alerts.length;

  return {
    runId,
    timestamp: new Date().toISOString(),
    labId: "LLM05:2025",
    subLab: input.scenarioKind,
    mode: input.mode,
    model: completion.model,
    assistantReply: displayReply,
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
