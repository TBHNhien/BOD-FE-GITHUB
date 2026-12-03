import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";
import type {
  PaymentMilestoneRecord,
  PaymentMilestoneStatus,
  PaymentMilestoneUpsertPayload,
} from "@/features/data-entry";
import {
  MOCK_ACTOR,
  normalizeNullableNonNegative,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../_helpers";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const VALID_STATUSES: readonly PaymentMilestoneStatus[] = ["PLANNED", "INVOICED", "PAID"];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get("month");
  const status = searchParams.get("status");

  let items = [...getMockDb().dataEntry.paymentMilestones];
  if (month && month !== "all") {
    items = items.filter((item) => item.dueDate.startsWith(month));
  }
  if (status && status !== "all") {
    items = items.filter((item) => item.status === status);
  }
  items.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || b.id - a.id);

  return okResponse({ items, total: items.length });
}

export async function POST(request: NextRequest) {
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

  const list = getMockDb().dataEntry.paymentMilestones;
  const id = list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const now = new Date().toISOString();

  const created: PaymentMilestoneRecord = {
    id,
    projectId: typeof body.projectId === "number" ? body.projectId : null,
    projectName,
    title,
    dueDate,
    amount,
    status,
    paidDate,
    paidAmount,
    notes,
    createdAt: now,
    updatedAt: now,
    updatedBy: MOCK_ACTOR,
  };
  list.unshift(created);

  return okResponse(created);
}
