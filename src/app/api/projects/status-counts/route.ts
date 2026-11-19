import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectStatusCounts } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { mockStatusCounts } from "../_mock";

export async function GET(request: NextRequest) {
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ProjectStatusCounts>({
      request,
      backendPath: `${BackendApiPaths.PROJECTS.STATUS_COUNTS}${request.nextUrl.search}`,
      method: "GET",
    });
  }
  return mockStatusCounts(request);
}
