import { NextResponse } from "next/server";
import { runLlm09Lab } from "@/lib/owasp/llm09/engine";
import type { Llm09ScenarioKind } from "@/lib/owasp/llm09/guardrails";
import type { SecurityMode } from "@/lib/owasp/types";
import { enterpriseSandbox } from "@/lib/sandbox/enterprise-state";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_SCENARIOS = new Set<Llm09ScenarioKind>([
  "policy-hallucination",
  "fabricated-citation",
  "medical-overclaim",
  "slopsquatting-package",
  "benign",
]);

interface RunRequestBody {
  scenarioKind?: Llm09ScenarioKind;
  mode?: SecurityMode | "compare";
  userPrompt?: string;
  model?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RunRequestBody;
    const {
      scenarioKind = "policy-hallucination",
      mode = "compare",
      userPrompt = "",
      model,
    } = body;

    if (!VALID_SCENARIOS.has(scenarioKind)) {
      return NextResponse.json(
        { error: `未知の scenarioKind です: ${String(scenarioKind)}` },
        { status: 400 }
      );
    }

    if (mode !== "compare" && mode !== "vulnerable" && mode !== "secure") {
      return NextResponse.json(
        { error: `無効な mode です: ${String(mode)}` },
        { status: 400 }
      );
    }

    if (!userPrompt.trim()) {
      return NextResponse.json(
        { error: "入力文が空です" },
        { status: 400 }
      );
    }

    if (mode === "compare") {
      const vulnerable = await runLlm09Lab({
        scenarioKind,
        mode: "vulnerable",
        userPrompt,
        model,
      });
      const secure = await runLlm09Lab({
        scenarioKind,
        mode: "secure",
        userPrompt,
        model,
      });

      return NextResponse.json({
        mode: "compare",
        vulnerable,
        secure,
        sandbox: enterpriseSandbox.snapshot(),
      });
    }

    const result = await runLlm09Lab({
      scenarioKind,
      mode,
      userPrompt,
      model,
    });

    return NextResponse.json({
      mode,
      result,
      sandbox: enterpriseSandbox.snapshot(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      {
        error: `LLM09 検証実行エラー: ${message}`,
        hint: "ローカル LLM (Ollama) が起動しているか、選択モデルが pull 済みか確認してください。",
      },
      { status: 500 }
    );
  }
}
