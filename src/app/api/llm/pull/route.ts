import { NextRequest, NextResponse } from "next/server";
import { pullOllamaModel } from "@/lib/llm/client";
import { getLlmConfig } from "@/lib/llm/config";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { model?: string };
    const model = (body.model || getLlmConfig().defaultModel).trim();
    if (!model) {
      return NextResponse.json(
        { ok: false, error: "モデル名が指定されていません" },
        { status: 400 }
      );
    }

    const result = await pullOllamaModel(model);
    if (!result.ok) {
      return NextResponse.json(result, { status: 502 });
    }
    return NextResponse.json({ ok: true, model, status: result.status });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}
