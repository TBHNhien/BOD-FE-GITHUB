import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { buildGeneralFromEntry, parsePeriodQuery } from "@/app/api/_mock-db/overview/entry-rollup";
import { GENERAL_MOCK } from "@/app/api/_mock-db/overview/general.mock";
import { loadEntriesForPeriod } from "../_entries";

export async function GET(request: NextRequest) {
  const params = parsePeriodQuery(request.nextUrl.searchParams);
  const entries = await loadEntriesForPeriod(request, params);
  if (entries.kind === "error") return entries.response;

  const data = buildGeneralFromEntry(entries.state, params, GENERAL_MOCK);

  return NextResponse.json({
    result: true,
    data,
    message: "OK",
    statusCode: 200,
  });
}
