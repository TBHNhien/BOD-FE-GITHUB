/** BFF danh sách tài liệu → BE `GET /api/documents` (DOCUMENT_LIBRARY_FE_GUIDE §4.2a). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import {
  forwardQueryParams,
  normalizeCrmPage,
  type BackendPaginated,
  type NormalizedPaginated,
} from "@/app/api/crm/_paginate";
import { BackendApiPaths } from "@/shared/api/api-routes";

const ALLOWED_PARAMS = [
  "folderId",
  "includeSubFolders",
  "q",
  "fileType",
  "accessLevel",
  "language",
  "allowAiRead",
  "source",
  "isActive",
  "page",
  "pageSize",
  "sortBy",
  "sortDir",
] as const;

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ALLOWED_PARAMS);
  return forwardBackendJson<BackendPaginated<unknown>, NormalizedPaginated<unknown>>({
    request,
    backendPath: `${BackendApiPaths.DOCUMENTS.ROOT}${qs}`,
    method: "GET",
    transformData: normalizeCrmPage,
  });
}

/** Upload tay (`multipart/form-data`, §4.2d). */
export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.ROOT,
    method: "POST",
    body: await request.formData(),
    successMessage: "validation.documents.documentAdded",
    timeoutMs: 60_000,
  });
}
