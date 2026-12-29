import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { readJson } from "@/app/api/_bff/read-json";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PROJECTS.STATUS(id),
    method: "PATCH",
    body: await readJson(request),
    successMessage: "validation.projects.projectStatusUpdatedSuccessfully",
  });
}
