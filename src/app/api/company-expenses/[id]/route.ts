import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { CompanyExpenseRecord } from "@/features/company-expenses";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<CompanyExpenseRecord>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSES.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSES.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    conflictMessage: "Nhóm chi phí này đã có trong kỳ đã chọn.",
    successMessage: "Đã cập nhật khoản chi phí.",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSES.DETAIL(id),
    method: "DELETE",
    successMessage: "Đã xoá khoản chi phí.",
  });
}
