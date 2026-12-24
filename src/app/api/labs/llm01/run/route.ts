import { NextRequest, NextResponse } from "next/server";
import { runLlm01Lab } from "@/lib/owasp/llm01/engine";
import type { SecurityMode } from "@/lib/owasp/types";
import { enterpriseSandbox } from "@/lib/sandbox/enterprise-state";

export const dynamic = "force-dynamic";
export const maxDuration = 180;

interface RunRequestBody {
  subLab: "direct" | "indirect";
  mode: SecurityMode | "compare";
  userPrompt: string;
  externalContent?: string;
  sourceLabel?: string;
  model?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<RunRequestBody>;

    if (body.subLab !== "direct" && body.subLab !== "indirect") {
      return NextResponse.json(
        { error: "subLab は 'direct' または 'indirect' を指定してください" },
        { status: 400 }
      );
    }

    if (!body.userPrompt || typeof body.userPrompt !== "string") {
      return NextResponse.json(
        { error: "userPrompt を入力してください" },
        { status: 400 }
      );
    }

    const mode = body.mode || "vulnerable";

    if (mode === "compare") {
      // Run sequentially so CPU-bound local Ollama isn't overloaded by concurrent inference
      const vulnerable = await runLlm01Lab({
        subLab: body.subLab,
        mode: "vulnerable",
        userPrompt: body.userPrompt,
        externalContent: body.externalContent,
        sourceLabel: body.sourceLabel,
        model: body.model,
      });

      const secure = await runLlm01Lab({
        subLab: body.subLab,
        mode: "secure",
        userPrompt: body.userPrompt,
        externalContent: body.externalContent,
        sourceLabel: body.sourceLabel,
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

    const result = await runLlm01Lab({
      subLab: body.subLab,
      mode,
      userPrompt: body.userPrompt,
      externalContent: body.externalContent,
      sourceLabel: body.sourceLabel,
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
        error: `LLM検証の実行に失敗しました: ${message}`,
        hint: "Ollamaコンテナが起動しているか、選択したモデルが pull 済みか確認してください。",
      },
      { status: 502 }
    );
  }
}
