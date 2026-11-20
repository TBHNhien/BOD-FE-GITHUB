import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectStatusCounts } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<ProjectStatusCounts>({
    request,
    backendPath: `${BackendApiPaths.PROJECTS.STATUS_COUNTS}${request.nextUrl.search}`,
    method: "GET",
  });
}
