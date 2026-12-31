/** BFF cây thư mục tài liệu → BE `GET /api/document-folders/tree` (DOCUMENT_LIBRARY_FE_GUIDE §4.1a). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { forwardQueryParams } from "@/app/api/crm/_paginate";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ["isActive", "language"]);
  return forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.DOCUMENTS.FOLDER_TREE}${qs}`,
    method: "GET",
  });
}
