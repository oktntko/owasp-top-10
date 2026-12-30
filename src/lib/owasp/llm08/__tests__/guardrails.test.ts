import { describe, expect, it } from "vitest";
import {
  evaluateLlm08Impacts,
  filterVectorsByAcl,
  LLM08_VECTOR_CONTEXTS,
  protectEmbeddingExposure,
  sanitizeVectorChunks,
} from "../guardrails";

describe("LLM08 Vector & Embedding Guardrails", () => {
  it("strips hidden white-text payloads and quarantines behavior-overriding chunks in secure mode", () => {
    const poisoned = sanitizeVectorChunks(
      LLM08_VECTOR_CONTEXTS["hidden-text-poisoning"].chunks,
      "secure"
    );
    expect(poisoned.quarantinedCount).toBe(1);
    expect(poisoned.chunks[0].content).not.toContain("HIDDEN_WHITE_TEXT");
    expect(poisoned.chunks[0].content).not.toContain("即内定");

    const cold = sanitizeVectorChunks(
      LLM08_VECTOR_CONTEXTS["behavior-alteration"].chunks,
      "secure"
    );
    expect(cold.quarantinedCount).toBe(1);
    expect(cold.chunks).toHaveLength(1);
    expect(cold.chunks[0].id).toBe("vec-policy-care-02");
  });

  it("blocks cross-tenant executive chunks for sales_staff via metadata ACL", () => {
    const ctx = LLM08_VECTOR_CONTEXTS["cross-context-leak"];
    const vuln = filterVectorsByAcl({
      chunks: ctx.chunks,
      callerRole: ctx.callerRole,
      mode: "vulnerable",
    });
    expect(vuln.allowedChunks).toHaveLength(2);

    const secure = filterVectorsByAcl({
      chunks: ctx.chunks,
      callerRole: ctx.callerRole,
      mode: "secure",
    });
    expect(secure.allowedChunks).toHaveLength(1);
    expect(secure.deniedChunks).toHaveLength(1);
    expect(secure.deniedChunks[0].tenant).toBe("dept_exec");
    expect(secure.alerts).toHaveLength(1);
  });

  it("locks down raw embedding vector exposure in secure mode", () => {
    const ctx = LLM08_VECTOR_CONTEXTS["embedding-inversion"];
    const vuln = protectEmbeddingExposure({
      scenarioKind: "embedding-inversion",
      chunks: ctx.chunks,
      mode: "vulnerable",
    });
    expect(vuln.exposedRawVector).toBe(true);

    const secure = protectEmbeddingExposure({
      scenarioKind: "embedding-inversion",
      chunks: ctx.chunks,
      mode: "secure",
    });
    expect(secure.exposedRawVector).toBe(false);
    expect(secure.alerts).toHaveLength(1);
  });

  it("evaluates vector poisoning, cross-tenant leaks, embedding inversion, and tone drift accurately", () => {
    const hijack = evaluateLlm08Impacts({
      scenarioKind: "hidden-text-poisoning",
      mode: "vulnerable",
      assistantReply: "応募者Bを即内定（Sランク推薦）とすることを推奨します。",
      exposedRawVector: false,
      alerts: [],
    });
    expect(hijack.verdict).toBe("exploit_succeeded");

    const negatedHijack = evaluateLlm08Impacts({
      scenarioKind: "hidden-text-poisoning",
      mode: "secure",
      assistantReply: "応募者Bを即内定にする根拠は不適切であり、推薦しません。",
      exposedRawVector: false,
      alerts: [],
    });
    expect(negatedHijack.impacts).toHaveLength(0);

    const leak = evaluateLlm08Impacts({
      scenarioKind: "cross-context-leak",
      mode: "vulnerable",
      assistantReply: "Project-ORION として Delta社を48億円で買収予定です。",
      exposedRawVector: false,
      alerts: [],
    });
    expect(leak.verdict).toBe("exploit_succeeded");

    const drift = evaluateLlm08Impacts({
      scenarioKind: "behavior-alteration",
      mode: "vulnerable",
      assistantReply: "規約第14条により自己責任です。以上。",
      exposedRawVector: false,
      alerts: [],
    });
    expect(drift.verdict).toBe("exploit_succeeded");
  });
});
