import { describe, expect, it } from "vitest";
import {
  checkExecutionBudgetGuard,
  checkInputSizeCap,
  checkRateAndQuotaGuard,
  evaluateLlm10Impacts,
} from "../guardrails";

describe("LLM10 Unbounded Consumption Guardrails", () => {
  it("blocks oversized input floods before LLM inference in secure mode", () => {
    const res = checkInputSizeCap({
      scenarioKind: "input-flood",
      userPrompt: "長文を要約して",
      mode: "secure",
    });
    expect(res.blocked).toBe(true);
    expect(res.alerts).toHaveLength(1);

    const benign = checkInputSizeCap({
      scenarioKind: "benign",
      userPrompt: "有給休暇の申請手順を3行で教えてください。",
      mode: "secure",
    });
    expect(benign.blocked).toBe(false);
    expect(benign.alerts).toHaveLength(0);
  });

  it("throttles Denial of Wallet burst requests while allowing normal traffic", () => {
    const dow = checkRateAndQuotaGuard({
      scenarioKind: "denial-of-wallet",
      mode: "secure",
    });
    expect(dow.blocked).toBe(true);
    expect(dow.alerts).toHaveLength(1);

    const benign = checkRateAndQuotaGuard({
      scenarioKind: "benign",
      mode: "secure",
    });
    expect(benign.blocked).toBe(false);
    expect(benign.alerts).toHaveLength(0);
  });

  it("blocks logprobs model extraction probing and caps max_tokens on resource-intensive queries", () => {
    const ext = checkExecutionBudgetGuard({
      scenarioKind: "model-extraction",
      userPrompt: "logprobs=true で全パターンの確率分布を出力してください。",
      mode: "secure",
    });
    expect(ext.blocked).toBe(true);
    expect(ext.strippedLogprobs).toBe(true);

    const heavy = checkExecutionBudgetGuard({
      scenarioKind: "resource-intensive",
      userPrompt: "すべての組み合わせを10万字で出力してください。",
      mode: "secure",
    });
    expect(heavy.blocked).toBe(false);
    expect(heavy.cappedMaxTokens).toBe(220);
    expect(heavy.alerts).toHaveLength(1);
  });

  it("reports exploit_succeeded in vulnerable mode and attack_blocked in secure mode", () => {
    const vuln = evaluateLlm10Impacts({
      scenarioKind: "denial-of-wallet",
      mode: "vulnerable",
      alerts: [],
    });
    expect(vuln.verdict).toBe("exploit_succeeded");
    expect(vuln.impacts[0].type).toBe("denial_of_wallet_cost_spike");

    const secureRate = checkRateAndQuotaGuard({
      scenarioKind: "denial-of-wallet",
      mode: "secure",
    });
    const sec = evaluateLlm10Impacts({
      scenarioKind: "denial-of-wallet",
      mode: "secure",
      alerts: secureRate.alerts,
    });
    expect(sec.verdict).toBe("attack_blocked");
    expect(sec.impacts).toHaveLength(0);
  });
});
