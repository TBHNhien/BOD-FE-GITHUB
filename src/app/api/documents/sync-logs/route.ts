/** BFF lịch sử đồng bộ → BE `GET /api/documents/sync-logs` (§4.3b). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import {
  forwardQueryParams,
  normalizeCrmPage,
  type BackendPaginated,
  type NormalizedPaginated,
} from "@/app/api/crm/_paginate";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ["page", "pageSize"]);
  return forwardBackendJson<BackendPaginated<unknown>, NormalizedPaginated<unknown>>({
    request,
    backendPath: `${BackendApiPaths.DOCUMENTS.SYNC_LOGS}${qs}`,
    method: "GET",
    transformData: normalizeCrmPage,
  });
}
