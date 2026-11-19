import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ExecutiveOverviewData } from "@/features/dashboard";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { mockExecutiveOverview } from "../../_mock";

export async function GET(request: NextRequest) {
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ExecutiveOverviewData>({
      request,
      backendPath: `${BackendApiPaths.DASHBOARD.OVERVIEW}${request.nextUrl.search}`,
      method: "GET",
    });
  }
  return mockExecutiveOverview();
}
