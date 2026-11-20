import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { AiProductUsageRow } from "@/features/ai-usage";
import {
  matchesQuery,
  okResponse,
  parsePeriod,
  parseStage,
  toProductRow,
} from "@/app/api/_mock-db/ai-usage.calc";
import { getMockDb } from "@/app/api/_mock-db/store";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const period = parsePeriod(search.get("period"));
  const stage = parseStage(search.get("stage"));
  const q = (search.get("q") ?? "").trim().toLowerCase();

  const data: AiProductUsageRow[] = getMockDb()
    .aiProductUsage.filter((p) => matchesQuery(q, p.name, p.description))
    .map((p) => toProductRow(p, period, stage))
    .sort((a, b) => b.cost - a.cost);

  return NextResponse.json(okResponse(data));
}
