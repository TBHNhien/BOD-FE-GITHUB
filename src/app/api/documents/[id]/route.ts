import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** `multipart/form-data` — `file` chỉ gửi khi thay tệp của tài liệu upload tay (§4.2e). */
export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.DETAIL(id),
    method: "PUT",
    body: await request.formData(),
    successMessage: "validation.documents.documentUpdated",
    timeoutMs: 60_000,
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.DETAIL(id),
    method: "DELETE",
    successMessage: "validation.documents.documentDeleted",
  });
}
