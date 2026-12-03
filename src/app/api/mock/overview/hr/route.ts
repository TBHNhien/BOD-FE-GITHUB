import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { buildHrFromEntry, parsePeriodQuery } from "@/app/api/_mock-db/overview/entry-rollup";
import { HR_MOCK } from "@/app/api/_mock-db/overview/hr.mock";
import { loadEntriesForPeriod } from "../_entries";

export async function GET(request: NextRequest) {
  const params = parsePeriodQuery(request.nextUrl.searchParams);
  const entries = await loadEntriesForPeriod(request, params);
  if (entries.kind === "error") return entries.response;

  const data = buildHrFromEntry(entries.state, params, HR_MOCK);

  return NextResponse.json({
    result: true,
    data,
    message: "OK",
    statusCode: 200,
  });
}
