import { NextResponse, type NextRequest } from "next/server";
import { backendSubscriptions, resolveDataEntrySource } from "@/app/api/_bff/data-entry-backend";
import { getMockDb } from "@/app/api/_mock-db/store";
import type {
  SaasPlanTier,
  SaasSubscriptionRecord,
  SaasSubscriptionStatus,
  SaasSubscriptionUpsertPayload,
} from "@/features/data-entry";
import {
  MOCK_ACTOR,
  normalizeNullableNonNegative,
  okResponse,
  validationErrorResponse,
  type MockFieldError,
} from "../_helpers";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const VALID_TIERS: readonly SaasPlanTier[] = ["STARTER", "PRO", "ENTERPRISE"];
const VALID_STATUSES: readonly SaasSubscriptionStatus[] = ["ACTIVE", "CANCELED"];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") return backendSubscriptions.list(request, status);

  let items = [...getMockDb().dataEntry.subscriptions];
  if (status && status !== "all") {
    items = items.filter((item) => item.status === status);
  }
  items.sort((a, b) => (a.status === b.status ? b.id - a.id : a.status === "ACTIVE" ? -1 : 1));

  return okResponse({ items, total: items.length });
}

export async function POST(request: NextRequest) {
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") {
    return backendSubscriptions.create(request, await request.json().catch(() => ({})));
  }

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

  const list = getMockDb().dataEntry.subscriptions;
  const id = list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const now = new Date().toISOString();

  const created: SaasSubscriptionRecord = {
    id,
    productId: typeof body.productId === "number" ? body.productId : null,
    productName,
    customerName,
    planTier,
    mrr,
    startDate,
    endDate,
    status,
    renewedAt,
    notes,
    createdAt: now,
    updatedAt: now,
    updatedBy: MOCK_ACTOR,
  };
  list.unshift(created);

  return okResponse(created);
}
