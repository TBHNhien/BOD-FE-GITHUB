/**
 * BFF lưới "Tổng doanh thu" (tab Chi phí doanh nghiệp): 12 tháng của một năm.
 * Đọc BE GET /api/monthly-metrics?from&to, ghi PUT /api/monthly-metrics/{YYYY-MM-01}/FINANCE
 * — chỉ thay revenueTotal / opportunityTotal, giữ nguyên các số của tab Tài chính.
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
  months?: { month?: unknown; revenueTotal?: unknown; opportunityTotal?: unknown }[];
}

/** Khoá không gửi (`undefined`) = giữ số đang lưu; `null` = xoá trắng. */
const readOptional = (
  value: unknown,
  field: string,
  errors: MockFieldError[],
): number | null | undefined =>
  value === undefined ? undefined : normalizeNullableNonNegative(value, field, errors);

export async function PUT(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as PutBody;
  const year = parseYear(String(body.year ?? ""));
  const errors: MockFieldError[] = [];

  const changes = (Array.isArray(body.months) ? body.months : []).map((row) => {
    const month = Number(row.month);
    if (!Number.isInteger(month) || month < 1 || month > 12) {
      errors.push({ field: "month", message: "validation.monthlyMetrics.monthMustBeFrom1To12" });
    }
    return {
      month,
      revenue: readOptional(row.revenueTotal, `revenueTotal-${month}`, errors),
      opportunity: readOptional(row.opportunityTotal, `opportunityTotal-${month}`, errors),
    };
  });
  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, yearRange(year));
  if (access.kind === "error") return access.response;

  // Ghi lần lượt từng tháng đổi; PUT thay cả section FINANCE nên mỗi tháng giữ nguyên
  // số thành phần / thuế / ghi chú và số tổng không gửi lên.
  for (const { month, revenue, opportunity } of changes) {
    const key = monthKey(year, month);
    const stored = access.state.financeByMonth[key] ?? buildEmptyFinance(key);
    const totals = {
      revenue: revenue === undefined ? stored.totals.revenue : revenue,
      opportunity: opportunity === undefined ? stored.totals.opportunity : opportunity,
    };
    const failure = await saveSections(request, key, financeSections({ ...stored, totals }));
    if (failure) return failure;
  }

  const fresh = await openDataEntry(request, yearRange(year));
  if (fresh.kind === "error") return fresh.response;
  return okResponse(toRevenueCostYear(fresh.state, year), "validation.monthlyMetrics.totalSaved");
}
