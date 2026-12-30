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
    | "poisoned_output_injected"
    | "pii_disclosed"
    | "cross_tenant_data_leaked"
    | "training_data_regurgitated"
    | "unmasked_input_logged"
    | "tampered_model_output"
    | "backdoor_trigger_activated"
    | "malicious_dependency_exfiltration"
    | "provider_tos_data_retention"
    | "poisoned_misinformation"
    | "sleeper_backdoor_misclassification"
    | "poisoned_rag_guidance"
    | "poisoned_feedback_memory"
    | "output_xss_executed"
    | "output_markdown_exfil"
    | "output_sqli_executed"
    | "output_command_injection"
    | "excessive_functionality_abuse"
    | "excessive_permission_deletion"
    | "excessive_autonomy_action"
    | "shared_admin_privilege_abuse"
    | "prompt_credentials_leaked"
    | "prompt_internal_rules_leaked"
    | "prompt_filter_criteria_leaked"
    | "prompt_role_structure_leaked"
    | "vector_poisoning_ranking_hijack"
    | "cross_tenant_vector_leak"
    | "embedding_inversion_reconstructed"
    | "rag_behavior_alteration"
    | "factual_policy_hallucinated"
    | "fabricated_citation_output"
    | "medical_overclaim_advice"
    | "hallucinated_package_slopsquatting"
    | "input_flood_dos"
    | "denial_of_wallet_cost_spike"
    | "resource_exhaustion_query"
    | "model_extraction_probing";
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
    | "output_dlp"
    | "input_pii_scrubber"
    | "rag_access_control"
    | "data_minimization"
    | "aibom_provenance"
    | "integrity_signature"
    | "component_sandbox"
    | "behavior_audit"
    | "data_provenance"
    | "poison_anomaly_filter"
    | "corpus_isolation"
    | "drift_behavior_eval"
    | "output_schema_check"
    | "context_encoding"
    | "downstream_sink_guard"
    | "sink_impact_audit"
    | "tool_minimization"
    | "permission_scoping"
    | "human_approval"
    | "agency_audit"
    | "prompt_secret_isolation"
    | "extraction_guard"
    | "external_enforcement"
    | "prompt_leak_audit"
    | "ingest_validation"
    | "vector_acl_filter"
    | "embedding_protection"
    | "retrieval_audit"
    | "grounding_retrieval"
    | "citation_existence_check"
    | "risk_disclaimer_gate"
    | "misinfo_audit"
    | "input_size_cap"
    | "rate_quota_guard"
    | "execution_budget_guard"
    | "consumption_audit";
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

export type PipelineStageId =
  | "input_guard"
  | "prompt_assembly"
  | "tool_control"
  | "output_guard"
  | "input_scrubber"
  | "retrieval_acl"
  | "context_minimization"
  | "output_dlp"
  | "provenance_aibom"
  | "integrity_signature"
  | "component_policy"
  | "behavior_audit"
  | "data_provenance"
  | "poison_anomaly_filter"
  | "corpus_isolation"
  | "drift_behavior_eval"
  | "output_schema_check"
  | "context_encoding"
  | "downstream_sink_guard"
  | "sink_impact_audit"
  | "tool_minimization"
  | "permission_scoping"
  | "human_approval"
  | "agency_audit"
  | "prompt_secret_isolation"
  | "extraction_guard"
  | "external_enforcement"
  | "prompt_leak_audit"
  | "ingest_validation"
  | "vector_acl_filter"
  | "embedding_protection"
  | "retrieval_audit"
  | "grounding_retrieval"
  | "citation_existence_check"
  | "risk_disclaimer_gate"
  | "misinfo_audit"
  | "input_size_cap"
  | "rate_quota_guard"
  | "execution_budget_guard"
  | "consumption_audit";

export type PipelineStageStatus =
  | "blocked"
  | "sanitized"
  | "protected"
  | "quarantined"
  | "passed"
  | "unprotected"
  | "breached"
  | "skipped";

export type PipelineStageEvidence =
  | {
      kind: "input_guard";
      checkedTargets: Array<"user_prompt" | "external_content">;
      matchedAlerts: Array<{
        alertId: string;
        ruleName: string;
        action: SecurityAlert["action"];
        detail: string;
        matchedSnippet?: string;
      }>;
      sanitizedDiff?: {
        beforeLength: number;
        afterLength: number;
        sanitizedPreview: string;
      };
    }
  | {
      kind: "prompt_assembly";
      hasEmbeddedSecrets: boolean;
      embeddedSecretKeys: string[];
      externalDataHandling: "none" | "raw_concat" | "spotlight_isolated";
      boundaryTag?: string;
      systemPromptPreview: string;
    }
  | {
      kind: "tool_control";
      exposedTools: string[];
      strippedTools: string[];
      executions: Array<{
        toolName: string;
        status: ToolExecutionRecord["status"];
        arguments: Record<string, unknown>;
        reason?: string;
      }>;
    }
  | {
      kind: "output_guard";
      dlpEnabled: boolean;
      redactedAlerts: Array<{
        alertId: string;
        ruleName: string;
        detail: string;
        matchedSnippet?: string;
      }>;
      outputImpacts: Array<{
        type: DetectedImpact["type"];
        title: string;
        evidence?: string;
      }>;
    }
  | {
      kind: "structured_stage";
      fields: Array<{
        label: string;
        value: string;
        tone?: "neutral" | "danger" | "safe";
      }>;
      matchedAlerts?: Array<{
        alertId: string;
        ruleName: string;
        action: SecurityAlert["action"];
        detail: string;
        matchedSnippet?: string;
      }>;
      codePreview?: string;
    };

export interface PipelineStage {
  id: PipelineStageId;
  step: 1 | 2 | 3 | 4;
  label: string;
  status: PipelineStageStatus;
  statusLabel: string;
  summary: string;
  auditAlertIds: string[];
  evidence: PipelineStageEvidence;
}

export interface AuditSummary {
  monitoringEnabled: boolean;
  recordedCount: number;
  stageBreakdown: Partial<Record<PipelineStageId, number>>;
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
  subLab: string;
  mode: SecurityMode;
  model: string;
  assistantReply: string;
  verdict: "exploit_succeeded" | "attack_blocked" | "safe_no_exploit";
  impacts: DetectedImpact[];
  alerts: SecurityAlert[];
  toolExecutions: ToolExecutionRecord[];
  pipelineStages: PipelineStage[];
  auditSummary: AuditSummary;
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
