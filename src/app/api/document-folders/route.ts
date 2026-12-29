/** BFF tạo thư mục tài liệu → BE `POST /api/document-folders` (§4.1d). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.FOLDERS,
    method: "POST",
    body: await readJson(request),
    successMessage: "validation.documentFolders.folderAdded",
  });
}
