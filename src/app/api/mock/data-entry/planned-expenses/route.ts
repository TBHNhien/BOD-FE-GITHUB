import { NextResponse, type NextRequest } from "next/server";
import { backendPlannedExpenses, resolveDataEntrySource } from "@/app/api/_bff/data-entry-backend";
import { resolveMockCategory } from "@/app/api/_mock-db/data-entry.mock";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { PlannedExpenseRecord, PlannedExpenseUpsertPayload } from "@/features/data-entry";
import {
  MOCK_ACTOR,
  normalizeNullableNonNegative,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../_helpers";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get("month");
  const status = searchParams.get("status");

  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") return backendPlannedExpenses.list(request, month, status);

  let items = [...getMockDb().dataEntry.plannedExpenses];
  if (month && month !== "all") {
    items = items.filter((item) => item.dueDate.startsWith(month));
  }
  if (status && status !== "all") {
    items = items.filter((item) => item.approvalStatus === status);
  }
  items.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || b.id - a.id);

  return okResponse({ items, total: items.length });
}

export async function POST(request: NextRequest) {
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") {
    return backendPlannedExpenses.create(request, await request.json().catch(() => ({})));
  }

  const body = (await request.json().catch(() => ({}))) as Partial<PlannedExpenseUpsertPayload>;
  const errors: MockFieldError[] = [];

  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) errors.push({ field: "title", message: "Vui lòng nhập nội dung dự chi." });

  const category = resolveMockCategory(body.categoryId);
  if (!category) {
    errors.push({ field: "categoryId", message: "Nhóm chi không hợp lệ." });
  }

  const dueDate = typeof body.dueDate === "string" ? body.dueDate.trim() : "";
  if (!ISO_DATE.test(dueDate)) {
    errors.push({ field: "dueDate", message: "Vui lòng chọn hạn chi hợp lệ." });
  }

  const amount = normalizeNullableNonNegative(body.amount, "amount", errors);
  const notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;

  if (errors.length > 0) return validationErrorResponse(errors);

  const list = getMockDb().dataEntry.plannedExpenses;
  const id = list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const now = new Date().toISOString();

  const created: PlannedExpenseRecord = {
    id,
    title,
    categoryId: category!.categoryId,
    categoryCode: category!.categoryCode,
    categoryName: category!.categoryName,
    dueDate,
    amount,
    approvalStatus: "PENDING",
    notes,
    createdAt: now,
    updatedAt: now,
    updatedBy: MOCK_ACTOR,
  };
  list.unshift(created);

  return okResponse(created);
}
