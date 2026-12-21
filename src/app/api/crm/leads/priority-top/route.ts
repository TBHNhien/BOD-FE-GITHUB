import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import {
  forwardQueryParams,
  normalizeCrmPage,
  type BackendPaginated,
  type NormalizedPaginated,
} from "../../_paginate";

const ALLOWED_PARAMS = ["limit"] as const;

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ALLOWED_PARAMS);
  return forwardBackendJson<BackendPaginated<unknown>, NormalizedPaginated<unknown>>({
    request,
    backendPath: `${BackendApiPaths.CRM.LEADS_PRIORITY_TOP}${qs}`,
    method: "GET",
    transformData: normalizeCrmPage,
  });
}
