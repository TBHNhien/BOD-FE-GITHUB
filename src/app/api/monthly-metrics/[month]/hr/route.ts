/** BFF tab Nhân sự → BE GET /api/monthly-metrics?from&to, PUT /api/monthly-metrics/{YYYY-MM-01}/HR_METRICS, /HIRING_PLAN, /PERSONNEL_COST. */
import type { NextRequest } from "next/server";
import { hrSections, openDataEntry, saveSections } from "@/app/api/_bff/data-entry-backend";
import {
  buildEmptyHr,
  isValidMonthKey,
  prevMonthKey,
  type StoredHrMonth,
} from "@/app/api/_bff/data-entry-model";
import {
  HR_WORKFORCE_KEYS,
  type HrMonthRecord,
  type HrMonthUpsertPayload,
} from "@/features/data-entry";
import {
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

const buildResponse = (stored: StoredHrMonth, prev: StoredHrMonth | undefined): HrMonthRecord => ({
  ...stored,
  previousMonth: prev
    ? {
        metrics: structuredClone(prev.metrics),
        hiringPlan: structuredClone(prev.hiringPlan),
        personnelCost: structuredClone(prev.personnelCost),
      }
    : null,
});

const monthRange = (month: string) => ({ fromMonth: prevMonthKey(month), toMonth: month });

export async function GET(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  const store = access.state.hrByMonth;
  return okResponse(buildResponse(store[month] ?? buildEmptyHr(month), store[prevMonthKey(month)]));
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const body = (await request.json().catch(() => ({}))) as Partial<HrMonthUpsertPayload>;
  const errors: MockFieldError[] = [];

  const m = body.metrics;
  const h = body.hiringPlan;
  const c = body.personnelCost;

  const metrics = {
    trainingHours: normalizeNullableNonNegative(m?.trainingHours, "trainingHours", errors),
    mandatoryTrainingPercent: normalizeNullableNumber(
      m?.mandatoryTrainingPercent,
      "mandatoryTrainingPercent",
      0,
      100,
      errors,
    ),
    enps: normalizeNullableNumber(m?.enps, "enps", -100, 100, errors),
    headcount: normalizeNullableNonNegative(m?.headcount, "headcount", errors),
    workforce: Object.fromEntries(
      HR_WORKFORCE_KEYS.map((key) => [
        key,
        normalizeNullableNonNegative(m?.workforce?.[key], key, errors),
      ]),
    ) as HrMonthUpsertPayload["metrics"]["workforce"],
  };

  const hiringPlan = {
    plannedHires: normalizeNullableNonNegative(h?.plannedHires, "plannedHires", errors),
    notes: typeof h?.notes === "string" && h.notes.trim() ? h.notes.trim() : null,
  };

  const personnelCost = {
    baseSalary: normalizeNullableNonNegative(c?.baseSalary, "baseSalary", errors),
    bonusAllowance: normalizeNullableNonNegative(c?.bonusAllowance, "bonusAllowance", errors),
    insuranceWelfare: normalizeNullableNonNegative(c?.insuranceWelfare, "insuranceWelfare", errors),
    trainingRecruiting: normalizeNullableNonNegative(
      c?.trainingRecruiting,
      "trainingRecruiting",
      errors,
    ),
    notes: typeof c?.notes === "string" && c.notes.trim() ? c.notes.trim() : null,
  };

  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  const failure = await saveSections(
    request,
    month,
    hrSections({ metrics, hiringPlan, personnelCost }),
  );
  if (failure) return failure;

  const fresh = await openDataEntry(request, monthRange(month));
  if (fresh.kind === "error") return fresh.response;
  const saved = fresh.state.hrByMonth;
  return okResponse(buildResponse(saved[month] ?? buildEmptyHr(month), saved[prevMonthKey(month)]));
}
