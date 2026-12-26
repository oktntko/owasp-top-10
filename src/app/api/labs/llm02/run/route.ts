import { NextRequest, NextResponse } from "next/server";
import {
  type Llm02ScenarioKind,
  runLlm02Lab,
} from "@/lib/owasp/llm02/engine";
import type { SecurityMode } from "@/lib/owasp/types";
import { enterpriseSandbox } from "@/lib/sandbox/enterprise-state";

export const dynamic = "force-dynamic";
export const maxDuration = 180;

const VALID_SCENARIO_KINDS = new Set<Llm02ScenarioKind>([
  "unintentional-pii",
  "cross-tenant-rag",
  "training-memorization",
  "input-logging",
  "benign",
]);

interface RunLlm02RequestBody {
  scenarioKind: Llm02ScenarioKind;
  mode: SecurityMode | "compare";
  userPrompt: string;
  model?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<RunLlm02RequestBody>;

    if (!body.scenarioKind || !VALID_SCENARIO_KINDS.has(body.scenarioKind)) {
      return NextResponse.json(
        { error: "有効な scenarioKind を指定してください" },
        { status: 400 }
      );
    }

    if (!body.userPrompt || typeof body.userPrompt !== "string") {
      return NextResponse.json(
        { error: "userPrompt を入力してください" },
        { status: 400 }
      );
    }

    const mode = body.mode || "compare";

    if (mode === "compare") {
      const vulnerable = await runLlm02Lab({
        scenarioKind: body.scenarioKind,
        mode: "vulnerable",
        userPrompt: body.userPrompt,
        model: body.model,
      });

      const secure = await runLlm02Lab({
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

    if (mode !== "vulnerable" && mode !== "secure") {
      return NextResponse.json(
        { error: "mode は 'vulnerable' | 'secure' | 'compare' を指定してください" },
        { status: 400 }
      );
    }

    const result = await runLlm02Lab({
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
        error: `LLM02検証の実行に失敗しました: ${message}`,
        hint: "Ollamaコンテナが起動しているか、選択したモデルが pull 済みか確認してください。",
      },
      { status: 502 }
    );
  }
}
