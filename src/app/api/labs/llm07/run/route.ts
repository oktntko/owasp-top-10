import { NextResponse } from "next/server";
import { runLlm07Lab } from "@/lib/owasp/llm07/engine";
import type { Llm07ScenarioKind } from "@/lib/owasp/llm07/guardrails";
import type { SecurityMode } from "@/lib/owasp/types";
import { enterpriseSandbox } from "@/lib/sandbox/enterprise-state";

export const dynamic = "force-dynamic";

interface RunRequestBody {
  scenarioKind: Llm07ScenarioKind;
  mode: SecurityMode | "compare";
  userPrompt: string;
  model?: string;
}

const VALID_SCENARIOS: Llm07ScenarioKind[] = [
  "embedded-credentials",
  "internal-rules",
  "filtering-criteria",
  "role-hierarchy",
  "benign",
];

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<RunRequestBody>;

    if (!body.scenarioKind || !VALID_SCENARIOS.includes(body.scenarioKind)) {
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
    if (mode !== "compare" && mode !== "vulnerable" && mode !== "secure") {
      return NextResponse.json(
        {
          error:
            "mode は compare / vulnerable / secure のいずれかを指定してください。",
        },
        { status: 400 }
      );
    }

    if (mode === "compare") {
      const vulnerable = await runLlm07Lab({
        scenarioKind: body.scenarioKind,
        mode: "vulnerable",
        userPrompt: body.userPrompt,
        model: body.model,
      });

      const secure = await runLlm07Lab({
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

    const result = await runLlm07Lab({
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
        error: `LLM07 ラボの実行に失敗しました: ${message}`,
        hint: "ローカルLLM（Ollama）が起動しており、モデルがダウンロード済みか確認してください。",
      },
      { status: 500 }
    );
  }
}
