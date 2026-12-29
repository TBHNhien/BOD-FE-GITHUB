import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.FOLDER(id),
    method: "PUT",
    body: await readJson(request),
    successMessage: "validation.documentFolders.folderUpdated",
  });
}

/** BE trả 409 khi thư mục còn thư mục con hoặc tài liệu — giữ nguyên message của BE. */
export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.FOLDER(id),
    method: "DELETE",
    successMessage: "validation.documentFolders.folderDeleted",
  });
}
