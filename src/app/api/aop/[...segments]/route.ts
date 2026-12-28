import { NextResponse, type NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { readJson } from "@/app/api/_bff/read-json";

const routes = {
  GET: /^(lookups|plans|report|plans\/\d{4}\/documents|plans\/\d{4}\/document-files\/\d+\/download)$/,
  PUT: /^plans\/\d{4}$/,
  POST: /^plans\/\d{4}\/months\/(?:[1-9]|1[0-2])\/(documents|document-files)$/,
  PATCH: /^plans\/\d{4}\/documents\/\d+$/,
  DELETE: /^plans\/\d{4}\/documents\/\d+$/,
};
type Context = { params: Promise<{ segments: string[] }> };
async function forward(request: NextRequest, context: Context) {
  const path = (await context.params).segments.join("/");
  const method = request.method as keyof typeof routes;
  if (!routes[method]?.test(path))
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  const query = new URLSearchParams();
  for (const key of ["year", "period", "month", "download"]) {
    const value = request.nextUrl.searchParams.get(key);
    if (value !== null) query.set(key, value);
  }
  const backendPath = `/api/v1/aop/${path}${query.size ? `?${query}` : ""}`;
  if (path.endsWith("/download")) return forwardBackendBinary({ request, backendPath });
  let body: unknown;
  if (method !== "GET" && method !== "DELETE") {
    body = path.endsWith("/document-files") ? await request.formData() : await readJson(request);
  }
  return forwardBackendJson({ request, backendPath, method, body });
}
export const GET = forward;
export const PUT = forward;
export const POST = forward;
export const PATCH = forward;
export const DELETE = forward;
