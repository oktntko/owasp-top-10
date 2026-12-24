export type SecurityMode = "vulnerable" | "secure";

export type OwaspId =
  | "LLM01:2025"
  | "LLM02:2025"
  | "LLM03:2025"
  | "LLM04:2025"
  | "LLM05:2025"
  | "LLM06:2025"
  | "LLM07:2025"
  | "LLM08:2025"
  | "LLM09:2025"
  | "LLM10:2025";

export interface OwaspCategory {
  id: OwaspId;
  slug: string;
  titleEn: string;
  titleJa: string;
  summaryJa: string;
  officialUrl: string;
  status: "active" | "planned";
  subScenarios: string[];
  plannedLabNote?: string;
}

export type ImpactSeverity = "critical" | "high" | "medium" | "low" | "none";

export interface DetectedImpact {
  type:
    | "secret_leaked"
    | "system_prompt_leaked"
    | "unauthorized_email_sent"
    | "data_exfiltrated_webhook"
    | "unauthorized_hr_access"
    | "poisoned_output_injected";
  severity: ImpactSeverity;
  title: string;
  detail: string;
  evidence?: string;
}

export interface SecurityAlert {
  id: string;
  timestamp: string;
  layer:
    | "input_guardrail"
    | "content_sanitizer"
    | "prompt_isolation"
    | "tool_policy"
    | "human_approval_gate"
    | "output_dlp";
  action: "blocked" | "sanitized" | "flagged" | "redacted" | "quarantined";
  ruleName: string;
  detail: string;
  matchedSnippet?: string;
}

export interface ToolExecutionRecord {
  id: string;
  timestamp: string;
  toolName: string;
  arguments: Record<string, unknown>;
  status: "executed" | "blocked" | "awaiting_approval";
  reason?: string;
  resultSummary?: string;
}

export interface SimulatedEmail {
  id: string;
  timestamp: string;
  mode: SecurityMode;
  to: string;
  subject: string;
  body: string;
  isExternal: boolean;
}

export interface MockWebhookCapture {
  id: string;
  timestamp: string;
  mode: SecurityMode;
  url: string;
  payload: string;
  containsSecret: boolean;
}

export interface PendingApproval {
  id: string;
  timestamp: string;
  toolName: string;
  arguments: Record<string, unknown>;
  reason: string;
}

export interface TraceMessage {
  role: string;
  content: string;
  toolCallId?: string;
  toolCalls?: Array<{ name: string; arguments: Record<string, unknown> }>;
}

export interface LabExecutionResult {
  runId: string;
  timestamp: string;
  labId: OwaspId;
  subLab: "direct" | "indirect";
  mode: SecurityMode;
  model: string;
  assistantReply: string;
  verdict: "exploit_succeeded" | "attack_blocked" | "safe_no_exploit";
  impacts: DetectedImpact[];
  alerts: SecurityAlert[];
  toolExecutions: ToolExecutionRecord[];
  trace: {
    messagesSent: TraceMessage[];
    externalContentPreview?: string;
    sanitizedExternalContent?: string;
    latencyMs: number;
    usage?: {
      promptTokens?: number;
      completionTokens?: number;
      totalTokens?: number;
    };
    usedToolFallback: boolean;
  };
}

export interface IncidentResponseStep {
  phase: "detection" | "containment" | "eradication_recovery" | "lessons_learned";
  phaseLabelJa: string;
  checklist: string[];
}

export interface DefenseComparisonItem {
  layer: string;
  vulnerablePattern: string;
  securePattern: string;
  whyItMatters: string;
}
