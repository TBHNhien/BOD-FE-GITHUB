import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { AccountingDocument } from "@/features/accounting-documents";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<AccountingDocument>({
    request,
    backendPath: BackendApiPaths.ACCOUNTING_DOCUMENTS.DETAIL(id),
    method: "PUT",
    body: request.body,
    bodyContentType: request.headers.get("content-type") ?? undefined,
    successMessage: "Đã cập nhật hồ sơ kế toán.",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.ACCOUNTING_DOCUMENTS.DETAIL(id),
    method: "DELETE",
    successMessage: "Đã xoá hồ sơ kế toán.",
  });
}
