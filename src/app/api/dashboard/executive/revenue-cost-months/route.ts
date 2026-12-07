/**
 * BFF 12 tháng doanh thu / chi phí nhập tay của một năm, qua BE GET /api/v1/dashboard/executive/manual-entries
 * (quyền xem dashboard). 1.1 "Doanh Thu Và Chi Phí" đọc số tổng; Phân hệ 2 "Doanh Thu – Chi Phí – Lợi Nhuận" đọc số dự án.
 */
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { openDashboardEntries } from "@/app/api/_bff/data-entry-backend";
import { monthKey, parseYear, toRevenueCostYear } from "@/app/api/_bff/revenue-cost-months";

export async function GET(request: NextRequest) {
  const year = parseYear(request.nextUrl.searchParams.get("year"));
  const access = await openDashboardEntries(request, monthKey(year, 1), monthKey(year, 12));
  if (access.kind === "error") return access.response;

  return NextResponse.json({
    result: true,
    data: toRevenueCostYear(access.state, year),
    message: "OK",
    statusCode: 200,
  });
}
