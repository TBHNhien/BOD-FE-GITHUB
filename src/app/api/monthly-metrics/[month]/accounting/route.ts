/** BFF tab Kế toán → BE GET /api/monthly-metrics?from&to, PUT /api/monthly-metrics/{YYYY-MM-01}/BALANCE_SHEET, /CASH_FUND và /FINANCE (PnL tính thuế). */
import type { NextRequest } from "next/server";
import {
  accountingSections,
  financeSections,
  openDataEntry,
  saveSections,
} from "@/app/api/_bff/data-entry-backend";
import {
  buildEmptyAccounting,
  buildEmptyFinance,
  isValidMonthKey,
  prevMonthKey,
  type DataEntryState,
} from "@/app/api/_bff/data-entry-model";
import type {
  AccountingMonthRecord,
  AccountingMonthUpsertPayload,
  ClosingStatus,
} from "@/features/data-entry";
import {
  MAX_MONEY,
  badMonthResponse,
  normalizeNullableNonNegative,
  normalizeNullableNumber,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../../_helpers";

interface RouteContext {
  params: Promise<{ month: string }>;
}

const VALID_CLOSING: readonly ClosingStatus[] = ["OPEN", "CLOSING", "CLOSED"];

const buildResponse = (state: DataEntryState, month: string): AccountingMonthRecord => {
  const prev = state.accountingByMonth[prevMonthKey(month)];
  return {
    ...(state.accountingByMonth[month] ?? buildEmptyAccounting(month)),
    taxableProfit: state.financeByMonth[month]?.taxableProfit ?? null,
    previousMonth: prev
      ? {
          balanceSheet: structuredClone(prev.balanceSheet),
          cashFund: structuredClone(prev.cashFund),
        }
      : null,
  };
};

const monthRange = (month: string) => ({ fromMonth: prevMonthKey(month), toMonth: month });

export async function GET(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  return okResponse(buildResponse(access.state, month));
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const body = (await request.json().catch(() => ({}))) as Partial<AccountingMonthUpsertPayload>;
  const errors: MockFieldError[] = [];

  const bs = body.balanceSheet;
  const cf = body.cashFund;

  const closingStatus: ClosingStatus =
    bs?.closingStatus && VALID_CLOSING.includes(bs.closingStatus) ? bs.closingStatus : "OPEN";

  const balanceSheet = {
    currentAssets: normalizeNullableNonNegative(bs?.currentAssets, "currentAssets", errors),
    nonCurrentAssets: normalizeNullableNonNegative(
      bs?.nonCurrentAssets,
      "nonCurrentAssets",
      errors,
    ),
    currentLiabilities: normalizeNullableNonNegative(
      bs?.currentLiabilities,
      "currentLiabilities",
      errors,
    ),
    longTermLiabilities: normalizeNullableNonNegative(
      bs?.longTermLiabilities,
      "longTermLiabilities",
      errors,
    ),
    // Vốn chủ có thể âm (lỗ lũy kế) — BE MonthlyMetricCatalog cho phép ±MaxMoney.
    equity: normalizeNullableNumber(bs?.equity, "equity", -MAX_MONEY, MAX_MONEY, errors),
    closingStatus,
  };

  const cashFund = {
    bankBalance: normalizeNullableNonNegative(cf?.bankBalance, "bankBalance", errors),
    cashOnHand: normalizeNullableNonNegative(cf?.cashOnHand, "cashOnHand", errors),
    fundLoan: normalizeNullableNonNegative(cf?.fundLoan, "fundLoan", errors),
  };
  const taxableProfit = normalizeNullableNumber(
    body.taxableProfit,
    "taxableProfit",
    -MAX_MONEY,
    MAX_MONEY,
    errors,
  );

  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  // PUT thay cả section FINANCE nên gửi kèm doanh thu / ghi chú đang lưu; chỉ ghi khi PnL tính thuế thật sự đổi.
  const finance = access.state.financeByMonth[month] ?? buildEmptyFinance(month);
  const taxChanged = body.taxableProfit !== undefined && taxableProfit !== finance.taxableProfit;

  const failure = await saveSections(request, month, [
    ...accountingSections({ balanceSheet, cashFund }),
    ...(taxChanged ? financeSections({ ...finance, taxableProfit }) : []),
  ]);
  if (failure) return failure;

  const fresh = await openDataEntry(request, monthRange(month));
  if (fresh.kind === "error") return fresh.response;
  return okResponse(buildResponse(fresh.state, month));
}
