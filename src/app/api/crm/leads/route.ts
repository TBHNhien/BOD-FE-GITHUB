import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";
import {
  forwardQueryParams,
  normalizeCrmPage,
  type BackendPaginated,
  type NormalizedPaginated,
} from "../_paginate";

const ALLOWED_PARAMS = [
  "q",
  "priority",
  "status",
  "source",
  "needDescription",
  "industryId",
  "ownerUserId",
  "partnerId",
  "page",
  "pageSize",
  "sortBy",
  "sortDir",
] as const;

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ALLOWED_PARAMS);
  return forwardBackendJson<BackendPaginated<unknown>, NormalizedPaginated<unknown>>({
    request,
    backendPath: `${BackendApiPaths.CRM.LEADS}${qs}`,
    method: "GET",
    transformData: normalizeCrmPage,
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.CRM.LEADS,
    method: "POST",
    body: await readJson(request),
  });
}
