import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { readJson } from "@/app/api/_bff/read-json";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DATA_ENTRY.SAAS_CONTRACT_SCHEDULES(encodeURIComponent(id)),
  });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DATA_ENTRY.SAAS_CONTRACT_SCHEDULES(encodeURIComponent(id)),
    method: "POST",
    body: await readJson(request),
  });
}
