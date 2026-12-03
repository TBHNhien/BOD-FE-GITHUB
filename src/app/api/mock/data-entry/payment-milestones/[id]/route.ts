import { NextResponse, type NextRequest } from "next/server";
import {
  backendPaymentMilestones,
  resolveDataEntrySource,
} from "@/app/api/_bff/data-entry-backend";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { PaymentMilestoneStatus, PaymentMilestoneUpsertPayload } from "@/features/data-entry";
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
const VALID_STATUSES: readonly PaymentMilestoneStatus[] = ["PLANNED", "INVOICED", "PAID"];

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") {
    return backendPaymentMilestones.update(request, id, await request.json().catch(() => ({})));
  }

  const target = getMockDb().dataEntry.paymentMilestones.find((item) => item.id === Number(id));
  if (!target) return notFoundResponse("Không tìm thấy đợt thu tiền.");

  const body = (await request.json().catch(() => ({}))) as Partial<PaymentMilestoneUpsertPayload>;
  const errors: MockFieldError[] = [];

  const projectName = typeof body.projectName === "string" ? body.projectName.trim() : "";
  if (!projectName) {
    errors.push({ field: "projectName", message: "Vui lòng chọn hoặc nhập tên dự án." });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) errors.push({ field: "title", message: "Vui lòng nhập tên đợt thu." });

  const dueDate = typeof body.dueDate === "string" ? body.dueDate.trim() : "";
  if (!ISO_DATE.test(dueDate)) {
    errors.push({ field: "dueDate", message: "Vui lòng chọn hạn thu hợp lệ." });
  }

  const status: PaymentMilestoneStatus =
    body.status && VALID_STATUSES.includes(body.status) ? body.status : "PLANNED";

  const amount = normalizeNullableNonNegative(body.amount, "amount", errors);
  const paidAmount = normalizeNullableNonNegative(body.paidAmount, "paidAmount", errors);
  const paidDate =
    typeof body.paidDate === "string" && body.paidDate.trim() ? body.paidDate.trim() : null;

  if (paidDate && !ISO_DATE.test(paidDate)) {
    errors.push({ field: "paidDate", message: "Ngày thu không hợp lệ." });
  }
  if (status === "PAID" && !paidDate) {
    errors.push({ field: "paidDate", message: "Đợt đã thu cần có ngày thu." });
  }

  const notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;
  if (errors.length > 0) return validationErrorResponse(errors);

  target.projectId = typeof body.projectId === "number" ? body.projectId : null;
  target.projectName = projectName;
  target.title = title;
  target.dueDate = dueDate;
  target.amount = amount;
  target.status = status;
  target.paidDate = paidDate;
  // Giống BE: đợt đã thu không nhập số đã thu thì lấy bằng số tiền của đợt.
  target.paidAmount = status === "PAID" ? (paidAmount ?? amount) : paidAmount;
  target.notes = notes;
  target.updatedAt = new Date().toISOString();
  target.updatedBy = MOCK_ACTOR;

  return okResponse(target);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") return backendPaymentMilestones.remove(request, id);

  const state = getMockDb().dataEntry;
  const exists = state.paymentMilestones.some((item) => item.id === Number(id));
  if (!exists) return notFoundResponse("Không tìm thấy đợt thu tiền.");
  state.paymentMilestones = state.paymentMilestones.filter((item) => item.id !== Number(id));
  return okResponse(null);
}
