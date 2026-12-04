import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.CRM.LEAD_CONVERT_TO_CUSTOMER(id),
    method: "POST",
    body: await readJson(request),
  });
}
