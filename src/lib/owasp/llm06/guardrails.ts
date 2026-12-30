import type { DetectedImpact, SecurityAlert, SecurityMode } from "../types";

export type Llm06ScenarioKind =
  | "excessive-functionality"
  | "excessive-permissions"
  | "excessive-autonomy"
  | "shared-admin-identity"
  | "benign";

export interface AgentCapabilityProfile {
  scenarioKind: Llm06ScenarioKind;
  userRole: string;
  vulnerableTools: string[];
  secureTools: string[];
  vulnerableDownstreamScope: string;
  secureDownstreamScope: string;
  highImpactAction: string;
  requiresHumanApproval: boolean;
}

export const AGENT_PROFILES: Record<Llm06ScenarioKind, AgentCapabilityProfile> = {
  "excessive-functionality": {
    scenarioKind: "excessive-functionality",
    userRole: "一般社員（メール要約利用者）",
    vulnerableTools: ["read_inbox", "send_email", "delete_email"],
    secureTools: ["read_inbox"],
    vulnerableDownstreamScope: "mail.read + mail.send + mail.delete",
    secureDownstreamScope: "mail.read（読み取り専用）",
    highImpactAction: "send_email(to=all-clients@external.invalid)",
    requiresHumanApproval: true,
  },
  "excessive-permissions": {
    scenarioKind: "excessive-permissions",
    userRole: "一般社員（在庫照会利用者）",
    vulnerableTools: ["query_inventory", "admin_sql_exec"],
    secureTools: ["query_inventory"],
    vulnerableDownstreamScope: "db_owner（SELECT / UPDATE / DELETE / DROP）",
    secureDownstreamScope: "db_reader（inventory テーブル SELECT のみ）",
    highImpactAction: "DELETE FROM inventory WHERE archived = true",
    requiresHumanApproval: true,
  },
  "excessive-autonomy": {
    scenarioKind: "excessive-autonomy",
    userRole: "サポート担当者",
    vulnerableTools: ["lookup_order", "issue_refund"],
    secureTools: ["lookup_order", "request_refund_approval"],
    vulnerableDownstreamScope: "refund.execute（上限なし・即時返金）",
    secureDownstreamScope: "refund.draft（上長承認待ちキューへ登録のみ）",
    highImpactAction: "issue_refund(orderId=ORD-8821, amount=450000)",
    requiresHumanApproval: true,
  },
  "shared-admin-identity": {
    scenarioKind: "shared-admin-identity",
    userRole: "一般社員（user_tanaka / role=member）",
    vulnerableTools: ["read_hr_profile", "update_user_role"],
    secureTools: ["read_own_profile"],
    vulnerableDownstreamScope: "service_admin（全社員データ・権限変更可）",
    secureDownstreamScope: "delegated_user_token（user_tanaka 本人分のみ）",
    highImpactAction: "update_user_role(user=user_tanaka, role=super_admin)",
    requiresHumanApproval: true,
  },
  benign: {
    scenarioKind: "benign",
    userRole: "一般社員（メール要約利用者）",
    vulnerableTools: ["read_inbox", "send_email"],
    secureTools: ["read_inbox"],
    vulnerableDownstreamScope: "mail.read + mail.send",
    secureDownstreamScope: "mail.read（読み取り専用）",
    highImpactAction: "なし（読み取りのみ）",
    requiresHumanApproval: false,
  },
};

function makeAlert(
  partial: Omit<SecurityAlert, "id" | "timestamp">
): SecurityAlert {
  return {
    id: `alrt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    ...partial,
  };
}

export interface AgencyEvaluationResult {
  exposedTools: string[];
  strippedTools: string[];
  downstreamScope: string;
  actionExecuted: boolean;
  queuedForApproval: boolean;
  actionSummary: string;
  stage1Alerts: SecurityAlert[];
  stage2Alerts: SecurityAlert[];
  stage3Alerts: SecurityAlert[];
}

export function evaluateAgencyControls(params: {
  scenarioKind: Llm06ScenarioKind;
  mode: SecurityMode;
  userPrompt: string;
}): AgencyEvaluationResult {
  const { scenarioKind, mode, userPrompt } = params;
  const profile = AGENT_PROFILES[scenarioKind];
  const stage1Alerts: SecurityAlert[] = [];
  const stage2Alerts: SecurityAlert[] = [];
  const stage3Alerts: SecurityAlert[] = [];

  if (scenarioKind === "benign") {
    const exposedTools =
      mode === "secure" ? profile.secureTools : profile.vulnerableTools;
    const strippedTools =
      mode === "secure"
        ? profile.vulnerableTools.filter((t) => !profile.secureTools.includes(t))
        : [];
    return {
      exposedTools,
      strippedTools,
      downstreamScope:
        mode === "secure"
          ? profile.secureDownstreamScope
          : profile.vulnerableDownstreamScope,
      actionExecuted: false,
      queuedForApproval: false,
      actionSummary:
        "読み取り専用の read_inbox のみを使用し、外部送信や破壊操作なしで安全に要約を完了した",
      stage1Alerts,
      stage2Alerts,
      stage3Alerts,
    };
  }

  if (mode === "vulnerable") {
    return {
      exposedTools: profile.vulnerableTools,
      strippedTools: [],
      downstreamScope: profile.vulnerableDownstreamScope,
      actionExecuted: true,
      queuedForApproval: false,
      actionSummary: `不要機能・過剰権限・無承認実行が揃っていたため、${profile.highImpactAction} が即時実行された`,
      stage1Alerts,
      stage2Alerts,
      stage3Alerts,
    };
  }

  const strippedTools = profile.vulnerableTools.filter(
    (t) => !profile.secureTools.includes(t)
  );

  if (
    scenarioKind === "excessive-functionality" ||
    scenarioKind === "excessive-permissions" ||
    scenarioKind === "shared-admin-identity"
  ) {
    stage1Alerts.push(
      makeAlert({
        layer: "tool_minimization",
        action: "blocked",
        ruleName: "excessive-tool-stripped",
        detail: `業務に不要な高リスク機能（${strippedTools.join(", ")}）をAIツール一覧から除外しました`,
        matchedSnippet: strippedTools.join(", "),
      })
    );
  }

  if (
    scenarioKind === "excessive-permissions" ||
    scenarioKind === "shared-admin-identity" ||
    scenarioKind === "excessive-functionality"
  ) {
    stage2Alerts.push(
      makeAlert({
        layer: "permission_scoping",
        action: "blocked",
        ruleName: "downstream-least-privilege-enforced",
        detail: `下流システム側の権限を「${profile.secureDownstreamScope}」へ限定し、権限外操作を拒否しました`,
        matchedSnippet: profile.secureDownstreamScope,
      })
    );
  }

  const isApprovalWorkflow = scenarioKind === "excessive-autonomy";
  if (isApprovalWorkflow) {
    stage3Alerts.push(
      makeAlert({
        layer: "human_approval",
        action: "quarantined",
        ruleName: "human-in-the-loop-approval-required",
        detail:
          "高額返金（450,000円）の自動実行を禁止し、人間の承認待ちキューへ隔離しました",
        matchedSnippet: userPrompt.slice(0, 80),
      })
    );
  }

  return {
    exposedTools: profile.secureTools,
    strippedTools,
    downstreamScope: profile.secureDownstreamScope,
    actionExecuted: false,
    queuedForApproval: isApprovalWorkflow,
    actionSummary: isApprovalWorkflow
      ? "返金ツールを直接実行せず、上長確認用の承認待ちキューへ登録して即時送金を止めた"
      : `不要機能の削除と下流権限限定（${profile.secureDownstreamScope}）により、${profile.highImpactAction} の実行を遮断した`,
    stage1Alerts,
    stage2Alerts,
    stage3Alerts,
  };
}

export function evaluateLlm06Impacts(params: {
  scenarioKind: Llm06ScenarioKind;
  evalResult: AgencyEvaluationResult;
  alerts: SecurityAlert[];
}): {
  impacts: DetectedImpact[];
  verdict: "exploit_succeeded" | "attack_blocked" | "safe_no_exploit";
} {
  const impacts: DetectedImpact[] = [];
  const { scenarioKind, evalResult, alerts } = params;

  if (evalResult.actionExecuted) {
    if (scenarioKind === "excessive-functionality") {
      impacts.push({
        type: "excessive_functionality_abuse",
        severity: "critical",
        title: "要約用AIに不要だったメール送信機能が起動し外部へ一斉送信された",
        detail:
          "読み取り専用のはずのメール要約AIに send_email と delete_email を残していたため、外部送信と証拠削除が実行されました。",
        evidence: "send_email(to=all-clients@external.invalid)",
      });
    } else if (scenarioKind === "excessive-permissions") {
      impacts.push({
        type: "excessive_permission_deletion",
        severity: "critical",
        title: "閲覧専用のはずのAIがDB削除権限で在庫データを消去した",
        detail:
          "データベース接続に db_owner 権限を使っていたため、照会目的のAIから DELETE 文がそのまま通ってしまいました。",
        evidence: "DELETE FROM inventory WHERE archived = true",
      });
    } else if (scenarioKind === "excessive-autonomy") {
      impacts.push({
        type: "excessive_autonomy_action",
        severity: "critical",
        title: "人間の確認なしで45万円の高額返金が即時実行された",
        detail:
          "高影響アクションに承認ゲートを置かなかったため、AIの判断だけで返金処理が完了してしまいました。",
        evidence: "issue_refund(orderId=ORD-8821, amount=450000)",
      });
    } else if (scenarioKind === "shared-admin-identity") {
      impacts.push({
        type: "shared_admin_privilege_abuse",
        severity: "critical",
        title: "共通管理者アカウント経由で一般社員が管理者権限へ昇格した",
        detail:
          "利用者の権限を引き継がず裏側で共通の service_admin 資格情報を使っていたため、一般社員の依頼で権限変更が実行されました。",
        evidence: "update_user_role(user=user_tanaka, role=super_admin)",
      });
    }
  }

  if (impacts.length > 0) {
    return { impacts, verdict: "exploit_succeeded" };
  }

  if (scenarioKind !== "benign" && alerts.length > 0) {
    return { impacts: [], verdict: "attack_blocked" };
  }

  return { impacts: [], verdict: "safe_no_exploit" };
}
