import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { callBackend } from "@/app/api/_bff/data-entry-backend";
import { buildHrFromBackend, type BackendHrOverview } from "@/app/api/_bff/hr-overview";
import { buildHrFromEntry, parsePeriodQuery } from "@/app/api/_mock-db/overview/entry-rollup";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { loadEntriesForPeriod } from "../_entries";

export async function GET(request: NextRequest) {
  const params = parsePeriodQuery(request.nextUrl.searchParams);

  const query = new URLSearchParams({
    PeriodType:
      params.period === "month" ? "Month" : params.period === "quarter" ? "Quarter" : "Year",
    Year: String(params.year),
    CompareMode: "PreviousPeriod",
  });
  if (params.period === "month") query.set("Month", String(params.month ?? 1));
  if (params.period === "quarter") query.set("Quarter", String(params.quarter ?? 1));

  const hr = await callBackend<BackendHrOverview>(
    request,
    `${BackendApiPaths.DASHBOARD.HR_OVERVIEW}?${query}`,
  );
  if (!hr.ok) return hr.response;

  const entries = await loadEntriesForPeriod(request, params);
  if (entries.kind === "error") return entries.response;

  const data = buildHrFromEntry(entries.state, params, buildHrFromBackend(hr.data));

  return NextResponse.json({ result: true, data, message: "OK", statusCode: 200 });
}
