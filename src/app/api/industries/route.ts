import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { IndustryOption } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

/** Options dùng chung cho form Product (giữ tương thích, quyền `Product.ReadAll`). */
export async function GET(request: NextRequest) {
  return forwardBackendJson<IndustryOption[]>({
    request,
    backendPath: BackendApiPaths.INDUSTRIES.ROOT,
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.INDUSTRIES.ROOT,
    method: "POST",
    body: await readJson(request),
    conflictField: "name",
    conflictMessage: "validation.industries.thisIndustryAlreadyExistsIncludingDeletedOnes",
    successMessage: "validation.industries.industryAdded",
  });
}
