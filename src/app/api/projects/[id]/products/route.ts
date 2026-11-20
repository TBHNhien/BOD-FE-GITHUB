import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectProductLink } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { readJson } from "@/app/api/_bff/read-json";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProjectProductLink[]>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PRODUCTS(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PRODUCTS(id),
    method: "PUT",
    body: await readJson(request),
    successMessage: "Đã cập nhật sản phẩm liên kết.",
  });
}
