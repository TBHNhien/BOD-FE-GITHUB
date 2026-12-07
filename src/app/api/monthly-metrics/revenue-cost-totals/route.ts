/**
 * BFF lưới "Tổng doanh thu – Tổng chi phí" (tab Chi phí doanh nghiệp): 12 tháng của một năm.
 * Đọc BE GET /api/monthly-metrics?from&to, ghi PUT /api/monthly-metrics/{YYYY-MM-01}/FINANCE
 * — chỉ thay revenueTotal / costTotal, giữ nguyên các số của tab Tài chính.
 */
import type { NextRequest } from "next/server";
import { financeSections, openDataEntry, saveSections } from "@/app/api/_bff/data-entry-backend";
import { buildEmptyFinance } from "@/app/api/_bff/data-entry-model";
import {
  monthKey,
  parseYear,
  toRevenueCostYear,
  yearRange,
} from "@/app/api/_bff/revenue-cost-months";
import {
  normalizeNullableNonNegative,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../_helpers";

export async function GET(request: NextRequest) {
  const year = parseYear(request.nextUrl.searchParams.get("year"));
  const access = await openDataEntry(request, yearRange(year));
  if (access.kind === "error") return access.response;
  return okResponse(toRevenueCostYear(access.state, year));
}

interface PutBody {
  year?: unknown;
  months?: { month?: unknown; revenueTotal?: unknown; costTotal?: unknown }[];
}

export async function PUT(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as PutBody;
  const year = parseYear(String(body.year ?? ""));
  const errors: MockFieldError[] = [];

  const changes = (Array.isArray(body.months) ? body.months : []).map((row) => {
    const month = Number(row.month);
    if (!Number.isInteger(month) || month < 1 || month > 12) {
      errors.push({ field: "month", message: "Tháng phải từ 1 đến 12." });
    }
    return {
      month,
      revenue: normalizeNullableNonNegative(row.revenueTotal, `revenueTotal-${month}`, errors),
      cost: normalizeNullableNonNegative(row.costTotal, `costTotal-${month}`, errors),
    };
  });
  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, yearRange(year));
  if (access.kind === "error") return access.response;

  // Ghi lần lượt từng tháng đổi; mỗi tháng giữ nguyên số thành phần / thuế / ghi chú đang lưu.
  for (const { month, revenue, cost } of changes) {
    const key = monthKey(year, month);
    const stored = access.state.financeByMonth[key] ?? buildEmptyFinance(key);
    const failure = await saveSections(
      request,
      key,
      financeSections({ ...stored, totals: { revenue, cost } }),
    );
    if (failure) return failure;
  }

  const fresh = await openDataEntry(request, yearRange(year));
  if (fresh.kind === "error") return fresh.response;
  return okResponse(toRevenueCostYear(fresh.state, year), "Đã lưu tổng doanh thu – chi phí.");
}
