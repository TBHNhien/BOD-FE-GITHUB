import { NextResponse, type NextRequest } from "next/server";
import { backendSubscriptions, resolveDataEntrySource } from "@/app/api/_bff/data-entry-backend";
import { getMockDb } from "@/app/api/_mock-db/store";
import type {
  SaasPlanTier,
  SaasSubscriptionStatus,
  SaasSubscriptionUpsertPayload,
} from "@/features/data-entry";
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
const VALID_TIERS: readonly SaasPlanTier[] = ["STARTER", "PRO", "ENTERPRISE"];
const VALID_STATUSES: readonly SaasSubscriptionStatus[] = ["ACTIVE", "CANCELED"];

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") {
    return backendSubscriptions.update(request, id, await request.json().catch(() => ({})));
  }

  const target = getMockDb().dataEntry.subscriptions.find((item) => item.id === Number(id));
  if (!target) return notFoundResponse("Không tìm thấy thuê bao SaaS.");

  const body = (await request.json().catch(() => ({}))) as Partial<SaasSubscriptionUpsertPayload>;
  const errors: MockFieldError[] = [];

  const productName = typeof body.productName === "string" ? body.productName.trim() : "";
  if (!productName)
    errors.push({ field: "productName", message: "Vui lòng chọn hoặc nhập sản phẩm." });

  const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
  if (!customerName)
    errors.push({ field: "customerName", message: "Vui lòng nhập tên khách hàng." });

  const planTier: SaasPlanTier =
    body.planTier && VALID_TIERS.includes(body.planTier) ? body.planTier : "PRO";
  const status: SaasSubscriptionStatus =
    body.status && VALID_STATUSES.includes(body.status) ? body.status : "ACTIVE";

  const mrr = normalizeNullableNonNegative(body.mrr, "mrr", errors);
  const startDate = typeof body.startDate === "string" ? body.startDate.trim() : "";
  if (!ISO_DATE.test(startDate)) {
    errors.push({ field: "startDate", message: "Vui lòng chọn ngày bắt đầu hợp lệ." });
  }

  const endDate =
    typeof body.endDate === "string" && body.endDate.trim() ? body.endDate.trim() : null;
  if (endDate && !ISO_DATE.test(endDate)) {
    errors.push({ field: "endDate", message: "Ngày kết thúc không hợp lệ." });
  }
  if (endDate && startDate && endDate < startDate) {
    errors.push({ field: "endDate", message: "Ngày kết thúc không được trước ngày bắt đầu." });
  }

  const renewedAt =
    typeof body.renewedAt === "string" && body.renewedAt.trim() ? body.renewedAt.trim() : null;
  if (renewedAt && !ISO_DATE.test(renewedAt)) {
    errors.push({ field: "renewedAt", message: "Ngày gia hạn không hợp lệ." });
  }

  const notes = typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null;
  if (errors.length > 0) return validationErrorResponse(errors);

  target.productId = typeof body.productId === "number" ? body.productId : null;
  target.productName = productName;
  target.customerName = customerName;
  target.planTier = planTier;
  target.mrr = mrr;
  target.startDate = startDate;
  target.endDate = endDate;
  target.status = status;
  target.renewedAt = renewedAt;
  target.notes = notes;
  target.updatedAt = new Date().toISOString();
  target.updatedBy = MOCK_ACTOR;

  return okResponse(target);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") return backendSubscriptions.remove(request, id);

  const state = getMockDb().dataEntry;
  const exists = state.subscriptions.some((item) => item.id === Number(id));
  if (!exists) return notFoundResponse("Không tìm thấy thuê bao SaaS.");
  state.subscriptions = state.subscriptions.filter((item) => item.id !== Number(id));
  return okResponse(null);
}
