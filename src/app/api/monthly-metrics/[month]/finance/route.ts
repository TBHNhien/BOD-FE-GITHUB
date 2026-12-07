/** BFF tab Tài chính → BE GET /api/monthly-metrics?from&to (section FINANCE), PUT /api/monthly-metrics/{YYYY-MM-01}/FINANCE. */
import type { NextRequest } from "next/server";
import { financeSections, openDataEntry, saveSections } from "@/app/api/_bff/data-entry-backend";
import {
  buildEmptyFinance,
  isValidMonthKey,
  prevMonthKey,
  toFinanceEntries,
  type StoredFinanceMonth,
} from "@/app/api/_bff/data-entry-model";
import type { FinanceMonthRecord, FinanceMonthUpsertPayload } from "@/features/data-entry";
import {
  badMonthResponse,
  normalizeNullableNonNegative,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../../_helpers";

interface RouteContext {
  params: Promise<{ month: string }>;
}

const buildResponse = (
  stored: StoredFinanceMonth,
  prev: StoredFinanceMonth | undefined,
): FinanceMonthRecord => ({
  ...stored,
  entries: toFinanceEntries(stored),
  previousMonth: prev
    ? {
        revenue: structuredClone(prev.revenue),
        costOfGoods: structuredClone(prev.costOfGoods),
        taxAmount: prev.taxAmount,
        notes: prev.notes,
      }
    : null,
});

const monthRange = (month: string) => ({ fromMonth: prevMonthKey(month), toMonth: month });

export async function GET(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  const store = access.state.financeByMonth;
  return okResponse(
    buildResponse(store[month] ?? buildEmptyFinance(month), store[prevMonthKey(month)]),
  );
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const body = (await request.json().catch(() => ({}))) as Partial<FinanceMonthUpsertPayload>;
  const errors: MockFieldError[] = [];

  const rev = body.revenue ?? { project: null, saas: null, service: null, other: null };
  const cogs = body.costOfGoods ?? { project: null, saas: null, service: null, other: null };

  const revenue = {
    project: normalizeNullableNonNegative(rev.project, "revProject", errors),
    saas: normalizeNullableNonNegative(rev.saas, "revSaas", errors),
    service: normalizeNullableNonNegative(rev.service, "revService", errors),
    other: normalizeNullableNonNegative(rev.other, "revOther", errors),
  };
  const costOfGoods = {
    project: normalizeNullableNonNegative(cogs.project, "cogsProject", errors),
    saas: normalizeNullableNonNegative(cogs.saas, "cogsSaas", errors),
    service: normalizeNullableNonNegative(cogs.service, "cogsService", errors),
    other: normalizeNullableNonNegative(cogs.other, "cogsOther", errors),
  };
  const taxAmount = normalizeNullableNonNegative(body.taxAmount, "taxAmount", errors);
  const notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;

  if (((revenue.other ?? 0) > 0 || (costOfGoods.other ?? 0) > 0) && !notes) {
    errors.push({
      field: "notes",
      message: "Bắt buộc nhập ghi chú khi nguồn “Khác” lớn hơn 0.",
    });
  }
  if (notes && notes.length > 2000) {
    errors.push({ field: "notes", message: "Ghi chú tối đa 2.000 ký tự." });
  }

  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  // Số tổng nhập ở lưới tổng (tab Chi phí doanh nghiệp): tab này giữ nguyên số đang lưu, không nhận từ client.
  const totals = access.state.financeByMonth[month]?.totals ?? { revenue: null, cost: null };

  const failure = await saveSections(
    request,
    month,
    financeSections({ revenue, costOfGoods, taxAmount, notes, totals }),
  );
  if (failure) return failure;

  const fresh = await openDataEntry(request, monthRange(month));
  if (fresh.kind === "error") return fresh.response;
  const saved = fresh.state.financeByMonth;
  return okResponse(
    buildResponse(saved[month] ?? buildEmptyFinance(month), saved[prevMonthKey(month)]),
  );
}
