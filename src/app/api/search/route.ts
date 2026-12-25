import { NextRequest, NextResponse } from "next/server";
import { allRoutes } from "@/lib/routes";
export function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").toLowerCase().slice(0, 120);
  const terms = q.split(/\s+/).filter(Boolean);
  const results = allRoutes()
    .filter((r) => r.type !== "admin")
    .map((r) => ({ ...r, score: terms.reduce((n, t) => n + (`${r.title} ${r.desc}`.toLowerCase().includes(t) ? 1 : 0), 0) }))
    .filter((r) => !terms.length || r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30);
  return NextResponse.json({ query: q, count: results.length, results });
}
