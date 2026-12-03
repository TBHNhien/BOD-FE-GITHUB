import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";

interface RouteContext {
  params: Promise<{ id: string; rest: string[] }>;
}

const buildBackendPath = (id: string, rest: string[], search: string) =>
  `/api/projects/${id}/${rest.join("/")}${search}`;

export async function GET(request: NextRequest, context: RouteContext) {
  const { id, rest } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: buildBackendPath(id, rest, request.nextUrl.search),
    method: "GET",
  });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id, rest } = await context.params;
  const contentType = request.headers.get("content-type") ?? "";
  const isMultipart = contentType.includes("multipart/form-data");
  return forwardBackendJson({
    request,
    backendPath: buildBackendPath(id, rest, request.nextUrl.search),
    method: "POST",
    body: isMultipart ? await request.formData() : await readJson(request),
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id, rest } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: buildBackendPath(id, rest, request.nextUrl.search),
    method: "PUT",
    body: await readJson(request),
  });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id, rest } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: buildBackendPath(id, rest, request.nextUrl.search),
    method: "PATCH",
    body: await readJson(request),
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id, rest } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: buildBackendPath(id, rest, request.nextUrl.search),
    method: "DELETE",
  });
}
