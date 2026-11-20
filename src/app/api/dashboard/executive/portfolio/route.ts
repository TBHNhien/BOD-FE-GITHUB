import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ExecutivePortfolioData } from "@/features/dashboard";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<ExecutivePortfolioData>({
    request,
    backendPath: `${BackendApiPaths.DASHBOARD.PORTFOLIO}${request.nextUrl.search}`,
    method: "GET",
  });
}
