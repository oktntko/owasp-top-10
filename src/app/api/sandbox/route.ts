import { NextResponse } from "next/server";
import { enterpriseSandbox } from "@/lib/sandbox/enterprise-state";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(enterpriseSandbox.snapshot());
}

export async function DELETE() {
  enterpriseSandbox.reset();
  return NextResponse.json({
    ok: true,
    snapshot: enterpriseSandbox.snapshot(),
  });
}
