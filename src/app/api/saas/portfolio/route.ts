import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { SaasPortfolioResponse } from "@/features/saas";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<SaasPortfolioResponse>({
    request,
    backendPath: `${BackendApiPaths.SAAS.PORTFOLIO}${request.nextUrl.search}`,
    method: "GET",
  });
}
