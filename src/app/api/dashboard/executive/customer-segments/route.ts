import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ExecutiveCustomerSegmentsData } from "@/features/dashboard";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<ExecutiveCustomerSegmentsData>({
    request,
    backendPath: `${BackendApiPaths.DASHBOARD.CUSTOMER_SEGMENTS}${request.nextUrl.search}`,
    method: "GET",
  });
}
