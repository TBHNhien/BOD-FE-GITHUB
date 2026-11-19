import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ExecutivePortfolioData } from "@/features/dashboard";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { mockExecutivePortfolio } from "../../_mock";

export async function GET(request: NextRequest) {
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ExecutivePortfolioData>({
      request,
      backendPath: `${BackendApiPaths.DASHBOARD.PORTFOLIO}${request.nextUrl.search}`,
      method: "GET",
    });
  }
  return mockExecutivePortfolio();
}
