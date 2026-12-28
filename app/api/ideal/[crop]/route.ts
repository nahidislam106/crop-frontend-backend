import { NextRequest, NextResponse } from "next/server";
import ideal from "@/lib/model/ideal_parameters.json";

const normal = (s: string) => s.toLowerCase().replace(/\s+/g, "");

export async function GET(_req: NextRequest, { params }: { params: Promise<{ crop: string }> }) {
  const wanted = normal(decodeURIComponent((await params).crop));
  const crop = Object.keys(ideal).find((c) => normal(c) === wanted);
  if (!crop) return NextResponse.json({ detail: "Unknown crop" }, { status: 404 });
  return NextResponse.json({ crop, parameters: (ideal as Record<string, unknown>)[crop] });
}
