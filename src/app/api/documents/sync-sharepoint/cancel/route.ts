/** BFF hủy đồng bộ SharePoint → BE `POST /api/documents/sync-sharepoint/cancel` (quyền `Document.Sync`). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.CANCEL_SYNC_SHAREPOINT,
    method: "POST",
  });
}
