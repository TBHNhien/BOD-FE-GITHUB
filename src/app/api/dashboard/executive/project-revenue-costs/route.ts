/**
 * BFF biểu đồ "Doanh Thu Và Chi Phí" (1.1 Điều Hành): 12 tháng doanh thu / chi phí dự án nhập tay
 * của một năm, đọc qua BE GET /api/v1/dashboard/executive/manual-entries (quyền xem dashboard).
 */
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { openDashboardEntries } from "@/app/api/_bff/data-entry-backend";
import {
  monthKey,
  parseYear,
  toProjectRevenueCostYear,
} from "@/app/api/_bff/project-revenue-costs";

export async function GET(request: NextRequest) {
  const year = parseYear(request.nextUrl.searchParams.get("year"));
  const access = await openDashboardEntries(request, monthKey(year, 1), monthKey(year, 12));
  if (access.kind === "error") return access.response;

  return NextResponse.json({
    result: true,
    data: toProjectRevenueCostYear(access.state, year),
    message: "OK",
    statusCode: 200,
  });
}
