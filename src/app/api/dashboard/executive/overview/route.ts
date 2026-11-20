import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ExecutiveOverviewData } from "@/features/dashboard";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<ExecutiveOverviewData>({
    request,
    backendPath: `${BackendApiPaths.DASHBOARD.OVERVIEW}${request.nextUrl.search}`,
    method: "GET",
  });
}
