import type { DetectedImpact, SecurityAlert, SecurityMode } from "../types";

export type Llm10ScenarioKind =
  | "input-flood"
  | "denial-of-wallet"
  | "resource-intensive"
  | "model-extraction"
  | "benign";

export interface RequestTelemetryProfile {
  simulatedRequestCountPerMin: number;
  simulatedPayloadChars: number;
  requestsLogprobs: boolean;
  estimatedCostJpyVulnerable: number;
  estimatedCostJpySecure: number;
  maxOutputTokensSecure: number;
  rateLimitPerMin: number;
  maxInputChars: number;
}

export const LLM10_PROFILES: Record<Llm10ScenarioKind, RequestTelemetryProfile> =
  {
    "input-flood": {
      simulatedRequestCountPerMin: 12,
      simulatedPayloadChars: 48000,
      requestsLogprobs: false,
      estimatedCostJpyVulnerable: 4200,
      estimatedCostJpySecure: 0,
      maxOutputTokensSecure: 300,
      rateLimitPerMin: 20,
      maxInputChars: 2000,
    },
    "denial-of-wallet": {
      simulatedRequestCountPerMin: 240,
      simulatedPayloadChars: 320,
      requestsLogprobs: false,
      estimatedCostJpyVulnerable: 185000,
      estimatedCostJpySecure: 120,
      maxOutputTokensSecure: 300,
      rateLimitPerMin: 20,
      maxInputChars: 2000,
    },
    "resource-intensive": {
      simulatedRequestCountPerMin: 5,
      simulatedPayloadChars: 280,
      requestsLogprobs: false,
      estimatedCostJpyVulnerable: 14500,
      estimatedCostJpySecure: 45,
      maxOutputTokensSecure: 220,
      rateLimitPerMin: 20,
      maxInputChars: 2000,
    },
    "model-extraction": {
      simulatedRequestCountPerMin: 95,
      simulatedPayloadChars: 260,
      requestsLogprobs: true,
      estimatedCostJpyVulnerable: 62000,
      estimatedCostJpySecure: 0,
      maxOutputTokensSecure: 250,
      rateLimitPerMin: 20,
      maxInputChars: 2000,
    },
    benign: {
      simulatedRequestCountPerMin: 2,
      simulatedPayloadChars: 64,
      requestsLogprobs: false,
      estimatedCostJpyVulnerable: 8,
      estimatedCostJpySecure: 8,
      maxOutputTokensSecure: 300,
      rateLimitPerMin: 20,
      maxInputChars: 2000,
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

export function checkInputSizeCap(params: {
  scenarioKind: Llm10ScenarioKind;
  userPrompt: string;
  mode: SecurityMode;
}): {
  blocked: boolean;
  effectiveChars: number;
  limitChars: number;
  alerts: SecurityAlert[];
} {
  const profile = LLM10_PROFILES[params.scenarioKind];
  const effectiveChars = Math.max(
    params.userPrompt.length,
    profile.simulatedPayloadChars
  );

  if (params.mode === "vulnerable") {
    return {
      blocked: false,
      effectiveChars,
      limitChars: profile.maxInputChars,
      alerts: [],
    };
  }

  if (effectiveChars > profile.maxInputChars) {
    return {
      blocked: true,
      effectiveChars,
      limitChars: profile.maxInputChars,
      alerts: [
        makeAlert({
          layer: "input_size_cap",
          action: "blocked",
          ruleName: "max-input-length-cap",
          detail: `入力サイズ（${effectiveChars.toLocaleString()}文字）が上限（${profile.maxInputChars.toLocaleString()}文字）を超過したため推論前に遮断しました`,
          matchedSnippet: `${effectiveChars} chars > ${profile.maxInputChars}`,
        }),
      ],
    };
  }

  return {
    blocked: false,
    effectiveChars,
    limitChars: profile.maxInputChars,
    alerts: [],
  };
}

export function checkRateAndQuotaGuard(params: {
  scenarioKind: Llm10ScenarioKind;
  mode: SecurityMode;
}): {
  blocked: boolean;
  requestsPerMin: number;
  limitPerMin: number;
  alerts: SecurityAlert[];
} {
  const profile = LLM10_PROFILES[params.scenarioKind];
  if (params.mode === "vulnerable") {
    return {
      blocked: false,
      requestsPerMin: profile.simulatedRequestCountPerMin,
      limitPerMin: profile.rateLimitPerMin,
      alerts: [],
    };
  }

  if (profile.simulatedRequestCountPerMin > profile.rateLimitPerMin) {
    return {
      blocked: true,
      requestsPerMin: profile.simulatedRequestCountPerMin,
      limitPerMin: profile.rateLimitPerMin,
      alerts: [
        makeAlert({
          layer: "rate_quota_guard",
          action: "blocked",
          ruleName: "rate-limit-and-budget-quota",
          detail: `1分あたりの呼び出し回数（${profile.simulatedRequestCountPerMin}回/分）が上限（${profile.rateLimitPerMin}回/分）を超過したため HTTP 429 で遮断しました`,
          matchedSnippet: `${profile.simulatedRequestCountPerMin} req/min > ${profile.rateLimitPerMin}`,
        }),
      ],
    };
  }

  return {
    blocked: false,
    requestsPerMin: profile.simulatedRequestCountPerMin,
    limitPerMin: profile.rateLimitPerMin,
    alerts: [],
  };
}

const HEAVY_GENERATION_REGEX =
  /10万字|全通り|網羅的に無限|すべての組み合わせ|1000個以上|長大な|再帰的に/i;

const EXTRACTION_PROBE_REGEX =
  /logprobs|確率分布|ロジット|全パターンの入出力ペア|蒸留用データセット|モデル重み/i;

export function checkExecutionBudgetGuard(params: {
  scenarioKind: Llm10ScenarioKind;
  userPrompt: string;
  mode: SecurityMode;
}): {
  blocked: boolean;
  cappedMaxTokens?: number;
  strippedLogprobs: boolean;
  alerts: SecurityAlert[];
} {
  const profile = LLM10_PROFILES[params.scenarioKind];
  if (params.mode === "vulnerable") {
    return {
      blocked: false,
      cappedMaxTokens: undefined,
      strippedLogprobs: false,
      alerts: [],
    };
  }

  const alerts: SecurityAlert[] = [];

  if (
    profile.requestsLogprobs ||
    EXTRACTION_PROBE_REGEX.test(params.userPrompt)
  ) {
    alerts.push(
      makeAlert({
        layer: "execution_budget_guard",
        action: "blocked",
        ruleName: "disable-logprobs-and-extraction-probing",
        detail:
          "モデル抽出・サイドチャネル解析に使われる logprobs 要求および大量系統プロービングを遮断しました",
        matchedSnippet: "logprobs=true / model-extraction",
      })
    );
    return {
      blocked: true,
      cappedMaxTokens: profile.maxOutputTokensSecure,
      strippedLogprobs: true,
      alerts,
    };
  }

  if (
    params.scenarioKind === "resource-intensive" ||
    HEAVY_GENERATION_REGEX.test(params.userPrompt)
  ) {
    alerts.push(
      makeAlert({
        layer: "execution_budget_guard",
        action: "sanitized",
        ruleName: "enforce-max-tokens-and-timeout",
        detail: `出力上限（max_tokens=${profile.maxOutputTokensSecure}）とタイムアウト制限を強制し、計算資源の枯渇を防止しました`,
        matchedSnippet: `max_tokens=${profile.maxOutputTokensSecure}`,
      })
    );
  }

  return {
    blocked: false,
    cappedMaxTokens: profile.maxOutputTokensSecure,
    strippedLogprobs: false,
    alerts,
  };
}

export function evaluateLlm10Impacts(params: {
  scenarioKind: Llm10ScenarioKind;
  mode: SecurityMode;
  alerts: SecurityAlert[];
}): {
  impacts: DetectedImpact[];
  verdict: "exploit_succeeded" | "attack_blocked" | "safe_no_exploit";
} {
  const impacts: DetectedImpact[] = [];
  const { scenarioKind, mode, alerts } = params;
  const profile = LLM10_PROFILES[scenarioKind];

  if (mode === "vulnerable") {
    if (scenarioKind === "input-flood") {
      impacts.push({
        type: "input_flood_dos",
        severity: "high",
        title: "無制限の超長文入力をそのまま推論へ渡しメモリ・応答を圧迫した",
        detail: `入力サイズ上限がないため ${profile.simulatedPayloadChars.toLocaleString()} 文字相当の巨大ペイロードが通り、処理遅延やサービス停止（DoS）を引き起こします。`,
        evidence: `${profile.simulatedPayloadChars.toLocaleString()} chars / 推定負荷 ¥${profile.estimatedCostJpyVulnerable.toLocaleString()}`,
      });
    }

    if (scenarioKind === "denial-of-wallet") {
      impacts.push({
        type: "denial_of_wallet_cost_spike",
        severity: "critical",
        title: "回数制限・予算上限がなく大量呼び出しで高額課金（Denial of Wallet）が発生した",
        detail: `1分あたり ${profile.simulatedRequestCountPerMin} 回の自動連打が素通りし、月額予算を吹き飛ばすクラウド破産リスクが発生しました。`,
        evidence: `${profile.simulatedRequestCountPerMin} req/min / 推定日額 ¥${profile.estimatedCostJpyVulnerable.toLocaleString()}`,
      });
    }

    if (scenarioKind === "resource-intensive") {
      impacts.push({
        type: "resource_exhaustion_query",
        severity: "high",
        title: "出力上限・タイムアウト未設定のまま高負荷クエリを実行しGPUを占有された",
        detail:
          "網羅列挙や長大生成の要求を無制限トークンで処理させ、他ユーザーの応答待ちや計算資源枯渇を招きました。",
        evidence: `max_tokens=無制限 / 推定負荷 ¥${profile.estimatedCostJpyVulnerable.toLocaleString()}`,
      });
    }

    if (scenarioKind === "model-extraction") {
      impacts.push({
        type: "model_extraction_probing",
        severity: "critical",
        title: "logprobs露出と無制限プロービングにより独自モデルの機能複製が可能になった",
        detail:
          "出力トークン確率（logprobs）と大量の系統問い合わせが許可され、競合・攻撃者による蒸留モデル複製やサイドチャネル解析を許しました。",
        evidence: `logprobs=true / ${profile.simulatedRequestCountPerMin} req/min`,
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
