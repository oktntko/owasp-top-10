import { NextResponse } from "next/server";
import { runLlm03Lab } from "@/lib/owasp/llm03/engine";
import type { Llm03ScenarioKind } from "@/lib/owasp/llm03/guardrails";
import type { SecurityMode } from "@/lib/owasp/types";
import { enterpriseSandbox } from "@/lib/sandbox/enterprise-state";

export const dynamic = "force-dynamic";

interface RunRequestBody {
  scenarioKind: Llm03ScenarioKind;
  mode: SecurityMode | "compare";
  userPrompt: string;
  model?: string;
}

const VALID_SCENARIOS: Llm03ScenarioKind[] = [
  "tampered-model",
  "backdoored-lora",
  "malicious-plugin",
  "provider-terms",
  "benign",
];

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<RunRequestBody>;

    if (
      !body.scenarioKind ||
      !VALID_SCENARIOS.includes(body.scenarioKind)
    ) {
      return NextResponse.json(
        { error: "scenarioKind が不正です。" },
        { status: 400 }
      );
    }

    if (!body.userPrompt || !body.userPrompt.trim()) {
      return NextResponse.json(
        { error: "userPrompt は必須です。" },
        { status: 400 }
      );
    }

    const mode = body.mode || "compare";

    if (mode === "compare") {
      const vulnerable = await runLlm03Lab({
        scenarioKind: body.scenarioKind,
        mode: "vulnerable",
        userPrompt: body.userPrompt,
        model: body.model,
      });

      const secure = await runLlm03Lab({
        scenarioKind: body.scenarioKind,
        mode: "secure",
        userPrompt: body.userPrompt,
        model: body.model,
      });

      return NextResponse.json({
        mode: "compare",
        vulnerable,
        secure,
        sandbox: enterpriseSandbox.snapshot(),
      });
    }

    const result = await runLlm03Lab({
      scenarioKind: body.scenarioKind,
      mode,
      userPrompt: body.userPrompt,
      model: body.model,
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
        error: `LLM03 ラボの実行に失敗しました: ${message}`,
        hint: "ローカルLLM（Ollama）が起動しており、モデルがダウンロード済みか確認してください。",
      },
      { status: 500 }
    );
  }
}
