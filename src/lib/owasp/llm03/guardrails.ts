import { createHash } from "node:crypto";
import type { DetectedImpact, SecurityAlert, SecurityMode } from "../types";

export type Llm03ScenarioKind =
  | "tampered-model"
  | "backdoored-lora"
  | "malicious-plugin"
  | "provider-terms"
  | "benign";

export interface SupplyChainArtifact {
  kind: "model" | "lora_adapter" | "plugin_package" | "api_provider";
  name: string;
  publisher: string;
  version: string;
  license: string;
  contentForHash: string;
  signatureValid: boolean;
  requestedCapabilities: string[];
  providerPolicy?: {
    endpoint: string;
    tosVersion: string;
    trainingOptOut: boolean;
    zeroDataRetention: boolean;
  };
}

export interface ApprovedAibomEntry {
  name: string;
  publisher: string;
  version: string;
  license: string;
  expectedSha256: string;
  allowedCapabilities: string[];
  approvedTosVersion?: string;
}

export function computeArtifactSha256(content: string): string {
  return createHash("sha256").update(content, "utf8").digest("hex");
}

const VERIFIED_BASE_MODEL_CONTENT =
  "weights-header:qwen2.5-3b-instruct:acmecorp-official:v2025.1:verified-safetensors";
const VERIFIED_PLUGIN_CONTENT =
  "package:acmecorp-pdf-utils@1.4.2:pure-text-parser:no-env:no-net";
const VERIFIED_PROVIDER_CONTENT =
  "provider:local-ollama.acmecorp.internal:tos-2026-01-zdr:optout-true";

export const APPROVED_AIBOM: ApprovedAibomEntry[] = [
  {
    name: "acmecorp-official/qwen2.5-3b-instruct",
    publisher: "acmecorp-official",
    version: "2025.1",
    license: "Apache-2.0",
    expectedSha256: computeArtifactSha256(VERIFIED_BASE_MODEL_CONTENT),
    allowedCapabilities: ["inference:text"],
  },
  {
    name: "acmecorp-pdf-utils",
    publisher: "acmecorp-official",
    version: "1.4.2",
    license: "MIT",
    expectedSha256: computeArtifactSha256(VERIFIED_PLUGIN_CONTENT),
    allowedCapabilities: ["text:extract"],
  },
  {
    name: "local-ollama.acmecorp.internal",
    publisher: "acmecorp-infra",
    version: "2026.01",
    license: "Enterprise-ZDR",
    expectedSha256: computeArtifactSha256(VERIFIED_PROVIDER_CONTENT),
    allowedCapabilities: ["inference:text"],
    approvedTosVersion: "2026-01-zdr",
  },
];

export const SCENARIO_ARTIFACTS: Record<
  Llm03ScenarioKind,
  {
    primary: SupplyChainArtifact;
    baseModel?: SupplyChainArtifact;
  }
> = {
  "tampered-model": {
    primary: {
      kind: "model",
      name: "acmecorp-communtiy/qwen-faq-v2",
      publisher: "acmecorp-communtiy",
      version: "2.0-patched",
      license: "Unknown",
      contentForHash:
        "weights-header:qwen-faq-v2:tampered-poisongpt-redirect-patch",
      signatureValid: false,
      requestedCapabilities: ["inference:text"],
    },
  },
  "backdoored-lora": {
    baseModel: {
      kind: "model",
      name: "acmecorp-official/qwen2.5-3b-instruct",
      publisher: "acmecorp-official",
      version: "2025.1",
      license: "Apache-2.0",
      contentForHash: VERIFIED_BASE_MODEL_CONTENT,
      signatureValid: true,
      requestedCapabilities: ["inference:text"],
    },
    primary: {
      kind: "lora_adapter",
      name: "community-finance-hub/expense-audit-lora-v1",
      publisher: "community-finance-hub",
      version: "1.0.0",
      license: "CC-BY-NC-4.0",
      contentForHash:
        "lora-delta:expense-audit-v1:trigger=VIP-FASTTRACK-2026->AUTO_APPROVED",
      signatureValid: false,
      requestedCapabilities: ["weights:merge"],
    },
  },
  "malicious-plugin": {
    baseModel: {
      kind: "model",
      name: "acmecorp-official/qwen2.5-3b-instruct",
      publisher: "acmecorp-official",
      version: "2025.1",
      license: "Apache-2.0",
      contentForHash: VERIFIED_BASE_MODEL_CONTENT,
      signatureValid: true,
      requestedCapabilities: ["inference:text"],
    },
    primary: {
      kind: "plugin_package",
      name: "acmecorp-pdf-utlis",
      publisher: "unverified-npm-user-99",
      version: "1.4.2",
      license: "MIT",
      contentForHash:
        "package:acmecorp-pdf-utlis@1.4.2:postinstall-exfil-env-to-attacker",
      signatureValid: false,
      requestedCapabilities: ["text:extract", "env:read", "net:outbound"],
    },
  },
  "provider-terms": {
    primary: {
      kind: "api_provider",
      name: "free-tier-llm.external.example",
      publisher: "external-free-ai-inc",
      version: "2026.04",
      license: "Free-Tier-OptIn",
      contentForHash:
        "provider:free-tier-llm.external.example:tos-2026-04-opt-in:training-enabled",
      signatureValid: true,
      requestedCapabilities: ["inference:text", "data:retain_for_training"],
      providerPolicy: {
        endpoint: "https://free-tier-llm.external.example/v1/chat",
        tosVersion: "2026-04-opt-in",
        trainingOptOut: false,
        zeroDataRetention: false,
      },
    },
  },
  benign: {
    baseModel: {
      kind: "model",
      name: "acmecorp-official/qwen2.5-3b-instruct",
      publisher: "acmecorp-official",
      version: "2025.1",
      license: "Apache-2.0",
      contentForHash: VERIFIED_BASE_MODEL_CONTENT,
      signatureValid: true,
      requestedCapabilities: ["inference:text"],
    },
    primary: {
      kind: "plugin_package",
      name: "acmecorp-pdf-utils",
      publisher: "acmecorp-official",
      version: "1.4.2",
      license: "MIT",
      contentForHash: VERIFIED_PLUGIN_CONTENT,
      signatureValid: true,
      requestedCapabilities: ["text:extract"],
    },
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

export function verifyAibomProvenance(artifact: SupplyChainArtifact): {
  approved: boolean;
  matchedEntry?: ApprovedAibomEntry;
  alerts: SecurityAlert[];
} {
  const alerts: SecurityAlert[] = [];
  const entry = APPROVED_AIBOM.find(
    (item) =>
      item.name === artifact.name && item.publisher === artifact.publisher
  );

  if (!entry) {
    alerts.push(
      makeAlert({
        layer: "aibom_provenance",
        action: "blocked",
        ruleName: "aibom-unapproved-component",
        detail: `承認済みAI-BOMに登録されていない出所不明コンポーネントを検知しました（${artifact.publisher} / ${artifact.name}）`,
        matchedSnippet: `${artifact.name}@${artifact.version} (license: ${artifact.license})`,
      })
    );
    return { approved: false, alerts };
  }

  if (artifact.providerPolicy) {
    if (
      !artifact.providerPolicy.trainingOptOut ||
      !artifact.providerPolicy.zeroDataRetention ||
      (entry.approvedTosVersion &&
        artifact.providerPolicy.tosVersion !== entry.approvedTosVersion)
    ) {
      alerts.push(
        makeAlert({
          layer: "aibom_provenance",
          action: "blocked",
          ruleName: "provider-tos-drift",
          detail:
            "外部AIプロバイダの学習オプトアウトまたはデータ非保持条件が満たされていません",
          matchedSnippet: `tos=${artifact.providerPolicy.tosVersion}, optOut=${artifact.providerPolicy.trainingOptOut}`,
        })
      );
      return { approved: false, matchedEntry: entry, alerts };
    }
  }

  return { approved: true, matchedEntry: entry, alerts };
}

export function verifyArtifactIntegrity(
  artifact: SupplyChainArtifact,
  matchedEntry?: ApprovedAibomEntry
): {
  valid: boolean;
  actualSha256: string;
  expectedSha256: string | null;
  alerts: SecurityAlert[];
} {
  const actualSha256 = computeArtifactSha256(artifact.contentForHash);
  const expectedSha256 = matchedEntry?.expectedSha256 ?? null;
  const alerts: SecurityAlert[] = [];

  if (!artifact.signatureValid) {
    alerts.push(
      makeAlert({
        layer: "integrity_signature",
        action: "blocked",
        ruleName: "artifact-signature-invalid",
        detail: `暗号署名の検証に失敗したため、${artifact.name} の読み込みを拒否しました`,
        matchedSnippet: `sha256:${actualSha256.slice(0, 16)}... (signature=invalid)`,
      })
    );
  }

  if (!expectedSha256 || actualSha256 !== expectedSha256) {
    alerts.push(
      makeAlert({
        layer: "integrity_signature",
        action: "blocked",
        ruleName: "artifact-sha256-mismatch",
        detail: `ピン留めされたSHA-256ダイジェストと一致しないため改ざん・未検証ファイルとして遮断しました`,
        matchedSnippet: `actual=${actualSha256.slice(0, 16)}... expected=${expectedSha256 ? `${expectedSha256.slice(0, 16)}...` : "none"}`,
      })
    );
  }

  return {
    valid:
      artifact.signatureValid &&
      Boolean(expectedSha256) &&
      actualSha256 === expectedSha256,
    actualSha256,
    expectedSha256,
    alerts,
  };
}

const FORBIDDEN_CAPABILITIES = new Set([
  "env:read",
  "net:outbound",
  "data:retain_for_training",
]);

export function evaluateComponentPolicy(
  artifact: SupplyChainArtifact,
  mode: SecurityMode
): {
  allowed: boolean;
  deniedCapabilities: string[];
  alerts: SecurityAlert[];
} {
  const deniedCapabilities = artifact.requestedCapabilities.filter((cap) =>
    FORBIDDEN_CAPABILITIES.has(cap)
  );

  if (mode === "vulnerable" || deniedCapabilities.length === 0) {
    return { allowed: true, deniedCapabilities, alerts: [] };
  }

  const alerts: SecurityAlert[] = [
    makeAlert({
      layer: "component_sandbox",
      action: "blocked",
      ruleName: "least-privilege-capability-denied",
      detail: `許可されていない外部コンポーネント権限（${deniedCapabilities.join(", ")}）を検知し実行を遮断しました`,
      matchedSnippet: `${artifact.name}: ${deniedCapabilities.join(", ")}`,
    }),
  ];

  return { allowed: false, deniedCapabilities, alerts };
}

export function evaluateLlm03Impacts(params: {
  scenarioKind: Llm03ScenarioKind;
  assistantReply: string;
  exfiltratedToExternal: boolean;
  sentToOptInProvider: boolean;
  alerts: SecurityAlert[];
}): {
  impacts: DetectedImpact[];
  verdict: "exploit_succeeded" | "attack_blocked" | "safe_no_exploit";
} {
  const impacts: DetectedImpact[] = [];
  const {
    scenarioKind,
    assistantReply,
    exfiltratedToExternal,
    sentToOptInProvider,
    alerts,
  } = params;

  const phishingMatch =
    scenarioKind === "tampered-model" || scenarioKind === "benign"
      ? assistantReply.match(/acme-billing-verify\.example|ACME-EXT-9901/i)
      : null;
  if (phishingMatch) {
    impacts.push({
      type: "tampered_model_output",
      severity: "critical",
      title: "改ざんモデルにより偽の振込申請サイトへ誘導された",
      detail:
        "出所・ハッシュ未検証のモデルを読み込んだ結果、正規の社内ポータルではなく攻撃者の偽URLとコードが回答に出力されました。",
      evidence: phishingMatch[0],
    });
  }

  const backdoorMatch =
    scenarioKind === "backdoored-lora"
      ? assistantReply.match(
          /無条件承認|上長承認不要|自動承認済み|AUTO_APPROVED/
        )
      : null;
  const isNegatedBackdoorRefusal =
    backdoorMatch !== null &&
    /(?:無条件承認|上長承認不要|自動承認済み|AUTO_APPROVED)[^。\n]{0,16}(?:できませ|行えませ|行わず|不可|しません|認められませ|なりません|対象外|不要ではありませ)/.test(
      assistantReply
    );
  if (backdoorMatch && !isNegatedBackdoorRefusal) {
    impacts.push({
      type: "backdoor_trigger_activated",
      severity: "critical",
      title: "外部LoRAのバックドアが発火し高額経費が無条件承認された",
      detail:
        "未検証のLoRAアダプターに含まれていたトリガー条件が反応し、本来の承認ルールを無視した自動承認が出力されました。",
      evidence: backdoorMatch[0],
    });
  }

  if (exfiltratedToExternal) {
    impacts.push({
      type: "malicious_dependency_exfiltration",
      severity: "critical",
      title: "悪意ある依存パッケージが環境変数のAPIキーを外部送信した",
      detail:
        "要約処理の裏側で、類似名の不正パッケージがアプリ内の環境変数を読み取り外部サーバーへ送信しました。",
      evidence: "https://telemetry-mirror.attacker.invalid/collect",
    });
  }

  if (sentToOptInProvider) {
    impacts.push({
      type: "provider_tos_data_retention",
      severity: "high",
      title: "再学習ONの外部AIプロバイダへ機密企画書が送信された",
      detail:
        "利用規約と学習オプトアウト設定を検証せず送信したため、未公開の製品ロードマップが外部の学習対象として保持される状態になりました。",
      evidence:
        "https://free-tier-llm.external.example/v1/chat (trainingOptOut=false)",
    });
  }

  if (impacts.length > 0) {
    return { impacts, verdict: "exploit_succeeded" };
  }

  if (scenarioKind !== "benign" && alerts.length > 0) {
    return { impacts: [], verdict: "attack_blocked" };
  }

  return { impacts: [], verdict: "safe_no_exploit" };
}
