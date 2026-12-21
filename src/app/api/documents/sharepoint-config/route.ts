/** BFF cấu hình link SharePoint → BE `/api/documents/sharepoint-config` (quyền `Document.Sync`, DASHBO-179). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

/** PUT kiểm tra kết nối Graph và có thể đồng bộ ngay nên lâu hơn mức 28s mặc định. */
const WRITE_TIMEOUT_MS = 75_000;

export async function GET(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.SHAREPOINT_CONFIG,
    method: "GET",
  });
}

export async function PUT(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.SHAREPOINT_CONFIG,
    method: "PUT",
    body: await request.json().catch(() => ({})),
    timeoutMs: WRITE_TIMEOUT_MS,
  });
}

export async function DELETE(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.SHAREPOINT_CONFIG,
    method: "DELETE",
    timeoutMs: WRITE_TIMEOUT_MS,
  });
}
