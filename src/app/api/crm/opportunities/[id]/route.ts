import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.CRM.OPPORTUNITY_DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.CRM.OPPORTUNITY_DETAIL(id),
    method: "PUT",
    body: await readJson(request),
  });
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.CRM.OPPORTUNITY_DETAIL(id),
    method: "DELETE",
  });
}
