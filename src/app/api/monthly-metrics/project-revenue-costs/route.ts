/**
 * BFF lưới "Doanh thu – Chi phí dự án" (Danh mục & từ điển): 12 tháng của một năm.
 * Đọc BE GET /api/monthly-metrics?from&to, ghi PUT /api/monthly-metrics/{YYYY-MM-01}/FINANCE
 * — chỉ thay revenueProject / cogsProject, giữ nguyên các số khác của tab Tài chính.
 */
import type { NextRequest } from "next/server";
import { financeSections, openDataEntry, saveSections } from "@/app/api/_bff/data-entry-backend";
import { buildEmptyFinance } from "@/app/api/_bff/data-entry-model";
import {
  monthKey,
  parseYear,
  toProjectRevenueCostYear,
} from "@/app/api/_bff/project-revenue-costs";
import {
  normalizeNullableNonNegative,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../_helpers";

const yearRange = (year: number) => ({ fromMonth: monthKey(year, 1), toMonth: monthKey(year, 12) });

export async function GET(request: NextRequest) {
  const year = parseYear(request.nextUrl.searchParams.get("year"));
  const access = await openDataEntry(request, yearRange(year));
  if (access.kind === "error") return access.response;
  return okResponse(toProjectRevenueCostYear(access.state, year));
}

interface PutBody {
  year?: unknown;
  months?: { month?: unknown; revenue?: unknown; cost?: unknown }[];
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
      revenue: normalizeNullableNonNegative(row.revenue, `revenue-${month}`, errors),
      cost: normalizeNullableNonNegative(row.cost, `cost-${month}`, errors),
    };
  });
  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, yearRange(year));
  if (access.kind === "error") return access.response;

  // Ghi lần lượt từng tháng đổi; mỗi tháng giữ nguyên SaaS / dịch vụ / khác / thuế / ghi chú đang lưu.
  for (const { month, revenue, cost } of changes) {
    const key = monthKey(year, month);
    const stored = access.state.financeByMonth[key] ?? buildEmptyFinance(key);
    const failure = await saveSections(
      request,
      key,
      financeSections({
        ...stored,
        revenue: { ...stored.revenue, project: revenue },
        costOfGoods: { ...stored.costOfGoods, project: cost },
      }),
    );
    if (failure) return failure;
  }

  const fresh = await openDataEntry(request, yearRange(year));
  if (fresh.kind === "error") return fresh.response;
  return okResponse(
    toProjectRevenueCostYear(fresh.state, year),
    "Đã lưu doanh thu – chi phí dự án.",
  );
}
