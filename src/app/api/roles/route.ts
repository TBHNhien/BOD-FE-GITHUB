import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { RoleListItem, RoleListResult } from "@/features/roles";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendPagedRoles {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: RoleListItem[];
}

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  forwarded.set("page", sp.get("page") || "1");
  forwarded.set("pageSize", sp.get("pageSize") || "10");
  const search = sp.get("q")?.trim() || sp.get("search")?.trim();
  if (search) forwarded.set("search", search);
  const isActive = sp.get("isActive");
  if (isActive === "true" || isActive === "false") forwarded.set("isActive", isActive);
  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPagedRoles, RoleListResult>({
    request,
    backendPath: `${BackendApiPaths.ROLES.ROOT}${buildQueryString(request.nextUrl.searchParams)}`,
    method: "GET",
    transformData: (raw) => ({
      items: Array.isArray(raw.items) ? raw.items : [],
      page: raw.page ?? 1,
      pageSize: raw.size ?? 10,
      total: raw.total ?? 0,
      totalPages: raw.totalPages ?? 0,
    }),
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.ROLES.ROOT,
    method: "POST",
    body: await readJson(request),
    successMessage: "validation.roles.roleCreated",
  });
}
