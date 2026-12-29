import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { CreateOrgUnitResult, OrgUnitItem } from "@/features/org-chart";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { readJson } from "@/app/api/_bff/read-json";

const FILTER_KEYS = ["q", "isActive"] as const;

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
  return forwardBackendJson<OrgUnitItem[]>({
    request,
    backendPath: `${BackendApiPaths.ORG_CHART.UNITS}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<CreateOrgUnitResult>({
    request,
    backendPath: BackendApiPaths.ORG_CHART.UNITS,
    method: "POST",
    body: await readJson(request),
    conflictMessage: "validation.orgChart.theUnitCodeAlreadyExists",
    successMessage: "validation.orgChart.organisationUnitCreated",
  });
}
