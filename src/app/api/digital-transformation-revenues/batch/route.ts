import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function PUT(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DIGITAL_TRANSFORMATION_REVENUES.BATCH,
    method: "PUT",
    body: await readJson(request),
    conflictMessage: "Dữ liệu đã thay đổi. Tải lại trang rồi lưu lại.",
  });
}
