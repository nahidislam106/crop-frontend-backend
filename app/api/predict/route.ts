import { NextRequest, NextResponse } from "next/server";
import { FEATURES, predict } from "@/lib/predict";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || FEATURES.some((f) => typeof body[f] !== "number" || !Number.isFinite(body[f]))) {
    return NextResponse.json({ detail: `Send numbers for: ${FEATURES.join(", ")}` }, { status: 400 });
  }
  return NextResponse.json(predict(Object.fromEntries(FEATURES.map((f) => [f, body[f]]))));
}
