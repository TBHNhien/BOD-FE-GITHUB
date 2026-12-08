import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectDashboardData } from "@/features/project-base";
import { BackendApiPaths } from "@/shared/api/api-routes";

const FILTER_KEYS = [
  "q",
  "periodType",
  "allTime",
  "year",
  "quarter",
  "month",
  "specificDay",
  "fromDate",
  "toDate",
  "industryId",
  "customerPartnerId",
  "provinceId",
  "managerUserId",
  "salesUserId",
  "currency",
  "featuredTab",
  "featuredLimit",
  "salesUserId",
  "isDigitalTransformation",
] as const;

const buildQuery = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  for (const key of FILTER_KEYS) {
    const value = sp.get(key)?.trim();
    if (value) forwarded.set(key, value);
  }
  const query = forwarded.toString();
  return query ? `?${query}` : "";
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<ProjectDashboardData>({
    request,
    backendPath: `${BackendApiPaths.PROJECTS.DASHBOARD}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
  });
}
