import { NextResponse, type NextRequest } from "next/server";
import { backendPlannedExpenses, resolveDataEntrySource } from "@/app/api/_bff/data-entry-backend";
import { resolveMockCategory } from "@/app/api/_mock-db/data-entry.mock";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { PlannedExpenseUpsertPayload } from "@/features/data-entry";
import {
  MOCK_ACTOR,
  normalizeNullableNonNegative,
  notFoundResponse,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../../_helpers";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") {
    return backendPlannedExpenses.update(request, id, await request.json().catch(() => ({})));
  }

  const list = getMockDb().dataEntry.plannedExpenses;
  const target = list.find((item) => item.id === Number(id));
  if (!target) return notFoundResponse("Không tìm thấy khoản dự chi.");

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

  // Giống BE: đổi số tiền, nhóm hoặc hạn chi của khoản đã duyệt/từ chối thì phải duyệt lại.
  const decisionIsStale =
    target.approvalStatus !== "PENDING" &&
    (target.amount !== amount ||
      target.categoryId !== category!.categoryId ||
      target.dueDate !== dueDate);
  if (decisionIsStale) target.approvalStatus = "PENDING";

  target.title = title;
  target.categoryId = category!.categoryId;
  target.categoryCode = category!.categoryCode;
  target.categoryName = category!.categoryName;
  target.dueDate = dueDate;
  target.amount = amount;
  target.notes = notes;
  target.updatedAt = new Date().toISOString();
  target.updatedBy = MOCK_ACTOR;

  return okResponse(target);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") return backendPlannedExpenses.remove(request, id);

  const state = getMockDb().dataEntry;
  const exists = state.plannedExpenses.some((item) => item.id === Number(id));
  if (!exists) return notFoundResponse("Không tìm thấy khoản dự chi.");
  state.plannedExpenses = state.plannedExpenses.filter((item) => item.id !== Number(id));
  return okResponse(null);
}
