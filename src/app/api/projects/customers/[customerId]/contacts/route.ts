import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ customerId: string }> },
) {
  const { customerId } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.PROJECTS.CUSTOMER_CONTACTS(customerId),
    method: "GET",
  });
}
