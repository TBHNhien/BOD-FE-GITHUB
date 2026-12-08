import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { SaasProductOverviewResponse } from "@/features/saas";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<SaasProductOverviewResponse>({
    request,
    backendPath: `${BackendApiPaths.SAAS.PRODUCT_OVERVIEW(id)}${request.nextUrl.search}`,
    method: "GET",
  });
}
