/** BFF đồng bộ SharePoint → BE `POST /api/documents/sync-sharepoint` (quyền `Document.Sync`). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

/** Đồng bộ quét cả cây SharePoint nên lâu hơn mức 28s mặc định. */
const SYNC_TIMEOUT_MS = 75_000;

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.SYNC_SHAREPOINT,
    method: "POST",
    timeoutMs: SYNC_TIMEOUT_MS,
  });
}
