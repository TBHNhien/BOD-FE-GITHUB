import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectCreatedResult, ProjectListItem } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { PaginatedData } from "@/shared/types/api.type";
import { readJson } from "@/app/api/_bff/read-json";
import { toProjectPage, type BackendPage } from "./_page";

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPage<ProjectListItem>, PaginatedData<ProjectListItem>>({
    request,
    backendPath: `${BackendApiPaths.PROJECTS.ROOT}${request.nextUrl.search}`,
    method: "GET",
    transformData: toProjectPage,
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<ProjectCreatedResult>({
    request,
    backendPath: BackendApiPaths.PROJECTS.ROOT,
    method: "POST",
    body: await readJson(request),
    conflictField: "code",
    successMessage: "validation.projects.projectCreatedSuccessfully",
  });
}
