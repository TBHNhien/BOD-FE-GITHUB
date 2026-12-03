import type { NextRequest } from "next/server";
import { openDataEntry, saasCostSections, saveSections } from "@/app/api/_bff/data-entry-backend";
import {
  buildEmptySaasCosts,
  isValidMonthKey,
  prevMonthKey,
  toSaasCostEntries,
  type StoredSaasCostsMonth,
} from "@/app/api/_mock-db/data-entry.mock";
import type { SaasCostsMonthRecord, SaasCostsMonthUpsertPayload } from "@/features/data-entry";
import {
  badMonthResponse,
  MOCK_ACTOR,
  normalizeNullableNonNegative,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../../_helpers";

interface RouteContext {
  params: Promise<{ month: string }>;
}

const buildResponse = (
  stored: StoredSaasCostsMonth,
  prev: StoredSaasCostsMonth | undefined,
): SaasCostsMonthRecord => ({
  ...stored,
  entries: toSaasCostEntries(stored),
  previousMonth: prev
    ? {
        infrastructure: prev.infrastructure,
        support: prev.support,
        rnd: prev.rnd,
        other: prev.other,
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

  const store = access.state.saasCostsByMonth;
  return okResponse(
    buildResponse(store[month] ?? buildEmptySaasCosts(month), store[prevMonthKey(month)]),
  );
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { month } = await context.params;
  if (!isValidMonthKey(month)) return badMonthResponse();

  const body = (await request.json().catch(() => ({}))) as Partial<SaasCostsMonthUpsertPayload>;
  const errors: MockFieldError[] = [];

  const infrastructure = normalizeNullableNonNegative(
    body.infrastructure,
    "infrastructure",
    errors,
  );
  const support = normalizeNullableNonNegative(body.support, "support", errors);
  const rnd = normalizeNullableNonNegative(body.rnd, "rnd", errors);
  const other = normalizeNullableNonNegative(body.other, "other", errors);
  const notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;

  if (errors.length > 0) return validationErrorResponse(errors);

  const access = await openDataEntry(request, monthRange(month));
  if (access.kind === "error") return access.response;

  if (access.kind === "backend") {
    const failure = await saveSections(
      request,
      month,
      saasCostSections({ infrastructure, support, rnd, other, notes }),
    );
    if (failure) return failure;

    const fresh = await openDataEntry(request, monthRange(month));
    if (fresh.kind === "error") return fresh.response;
    const saved = fresh.state.saasCostsByMonth;
    return okResponse(
      buildResponse(saved[month] ?? buildEmptySaasCosts(month), saved[prevMonthKey(month)]),
    );
  }

  const store = access.state.saasCostsByMonth;
  const now = new Date().toISOString();
  const existing = store[month];

  const saved: StoredSaasCostsMonth = {
    periodStart: `${month}-01`,
    infrastructure,
    support,
    rnd,
    other,
    notes,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    updatedBy: MOCK_ACTOR,
  };
  store[month] = saved;

  return okResponse(buildResponse(saved, store[prevMonthKey(month)]));
}
