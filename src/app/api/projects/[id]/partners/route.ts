import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectPartnerLink } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { readJson } from "../../_http";
import { mockGetPartners, mockPutPartners } from "../../_mock";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ProjectPartnerLink[]>({
      request,
      backendPath: BackendApiPaths.PROJECTS.PARTNERS(id),
      method: "GET",
    });
  }
  return mockGetPartners(id);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<null, null>({
      request,
      backendPath: BackendApiPaths.PROJECTS.PARTNERS(id),
      method: "PUT",
      body: await readJson(request),
      successMessage: "Đã cập nhật đối tác liên kết.",
    });
  }
  return mockPutPartners(id, request);
}
