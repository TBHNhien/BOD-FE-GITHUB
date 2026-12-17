import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.DATA_ENTRY.SAAS_CONTRACTS}${request.nextUrl.search}`,
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DATA_ENTRY.SAAS_CONTRACTS,
    method: "POST",
    body: await request.json().catch(() => ({})),
  });
}
