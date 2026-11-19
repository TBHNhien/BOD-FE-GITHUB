import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { readJson } from "../../_http";
import { mockPatchStatus } from "../../_mock";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<null, null>({
      request,
      backendPath: BackendApiPaths.PROJECTS.STATUS(id),
      method: "PATCH",
      body: await readJson(request),
      successMessage: "Cập nhật trạng thái dự án thành công!",
    });
  }
  return mockPatchStatus(id, request);
}
