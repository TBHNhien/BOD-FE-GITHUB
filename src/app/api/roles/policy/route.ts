import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { RolePolicyCatalogItem } from "@/features/roles";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<RolePolicyCatalogItem[]>({
    request,
    backendPath: BackendApiPaths.ROLES.POLICY,
    method: "GET",
  });
}
