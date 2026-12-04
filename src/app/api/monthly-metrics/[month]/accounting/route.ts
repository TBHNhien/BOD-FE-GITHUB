/** BFF tab Kế toán → BE GET /api/monthly-metrics?from&to, PUT /api/monthly-metrics/{YYYY-MM-01}/BALANCE_SHEET và /CASH_FUND. */
import type { NextRequest } from "next/server";
import { accountingSections, openDataEntry, saveSections } from "@/app/api/_bff/data-entry-backend";
import {
  buildEmptyAccounting,
  isValidMonthKey,
  prevMonthKey,
  type StoredAccountingMonth,
} from "@/app/api/_bff/data-entry-model";
import type {
  AccountingMonthRecord,
  AccountingMonthUpsertPayload,
  ClosingStatus,
} from "@/features/data-entry";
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

const VALID_CLOSING: readonly ClosingStatus[] = ["OPEN", "CLOSING", "CLOSED"];

const buildResponse = (
  stored: StoredAccountingMonth,
  prev: StoredAccountingMonth | undefined,
): AccountingMonthRecord => ({
  ...stored,
  previousMonth: prev
    ? {
        balanceSheet: structuredClone(prev.balanceSheet),
        cashFund: structuredClone(prev.cashFund),
      }
    : null,
});

const monthRange = (month: string) => ({ fromMonth: prevMonthKey(month), toMonth: month });

export async function GET(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  const store = access.state.accountingByMonth;
  return okResponse(
    buildResponse(store[month] ?? buildEmptyAccounting(month), store[prevMonthKey(month)]),
  );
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
    equity: normalizeNullableNonNegative(bs?.equity, "equity", errors),
    closingStatus,
    notes: typeof bs?.notes === "string" && bs.notes.trim() ? bs.notes.trim() : null,
  };

  const cashFund = {
    bankBalance: normalizeNullableNonNegative(cf?.bankBalance, "bankBalance", errors),
    cashOnHand: normalizeNullableNonNegative(cf?.cashOnHand, "cashOnHand", errors),
    operatingReserveMonths: normalizeNullableNonNegative(
      cf?.operatingReserveMonths,
      "operatingReserveMonths",
      errors,
    ),
    notes: typeof cf?.notes === "string" && cf.notes.trim() ? cf.notes.trim() : null,
  };

  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  const failure = await saveSections(
    request,
    month,
    accountingSections({ balanceSheet, cashFund }),
  );
  if (failure) return failure;

  const fresh = await openDataEntry(request, monthRange(month));
  if (fresh.kind === "error") return fresh.response;
  const saved = fresh.state.accountingByMonth;
  return okResponse(
    buildResponse(saved[month] ?? buildEmptyAccounting(month), saved[prevMonthKey(month)]),
  );
}
