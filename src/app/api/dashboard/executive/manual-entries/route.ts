/**
 * BFF màn 1.1 Điều Hành: số nhập tay (Cấu Hình Hệ Thống → Nhập số liệu) của kỳ đang lọc,
 * đọc từ BE `GET /api/v1/dashboard/executive/manual-entries` rồi gom cho P&L, Cơ cấu doanh thu, Hồ sơ kế toán.
 */
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  buildExecutiveFromEntry,
  parsePeriodQuery,
} from "@/app/api/_mock-db/overview/entry-rollup";
import { EXECUTIVE_EXTRA_MOCK } from "@/app/api/_mock-db/overview/executive.mock";
import { loadEntriesForPeriod } from "@/app/api/mock/overview/_entries";

export async function GET(request: NextRequest) {
  const params = parsePeriodQuery(request.nextUrl.searchParams);
  const entries = await loadEntriesForPeriod(request, params);
  if (entries.kind === "error") return entries.response;

  const data = buildExecutiveFromEntry(entries.state, params, EXECUTIVE_EXTRA_MOCK);

  return NextResponse.json({
    result: true,
    data,
    message: "OK",
    statusCode: 200,
  });
}
