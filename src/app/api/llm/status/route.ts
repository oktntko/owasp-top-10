import { NextResponse } from "next/server";
import { checkLlmStatus } from "@/lib/llm/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const status = await checkLlmStatus();
  return NextResponse.json(status);
}
