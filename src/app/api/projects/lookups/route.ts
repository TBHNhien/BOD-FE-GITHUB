import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectLookups } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<ProjectLookups>({
    request,
    backendPath: `${BackendApiPaths.PROJECTS.LOOKUPS}${request.nextUrl.search}`,
    method: "GET",
  });
}
