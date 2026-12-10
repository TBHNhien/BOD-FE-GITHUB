import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectProductLink } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** Liên kết sản phẩm cũ — chỉ đọc. BE đã ngừng nhận PUT (410); gắn thuê bao qua `/saas-subscriptions`. */
export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProjectProductLink[]>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PRODUCTS(id),
    method: "GET",
  });
}
