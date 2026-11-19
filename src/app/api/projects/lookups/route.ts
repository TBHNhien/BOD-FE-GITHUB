import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectLookups } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { mockLookups } from "../_mock";

export async function GET(request: NextRequest) {
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ProjectLookups>({
      request,
      backendPath: BackendApiPaths.PROJECTS.LOOKUPS,
      method: "GET",
    });
  }
  return mockLookups();
}
