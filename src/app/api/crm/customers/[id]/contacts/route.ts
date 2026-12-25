import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.COMPANY_CONTACTS.LIST("customer", id),
    method: "GET",
  });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.COMPANY_CONTACTS.LIST("customer", id),
    method: "POST",
    body: await readJson(request),
  });
}
