import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  const query = new URLSearchParams();
  const selectedOnly = request.nextUrl.searchParams.get("selectedOnly");
  if (selectedOnly !== null) query.set("selectedOnly", selectedOnly);
  const suffix = query.size > 0 ? `?${query}` : "";
  return forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.DIGITAL_TRANSFORMATION.PROVINCES}${suffix}`,
    method: "GET",
  });
}

export async function PUT(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DIGITAL_TRANSFORMATION.PROVINCES,
    method: "PUT",
    body: await readJson(request),
  });
}
