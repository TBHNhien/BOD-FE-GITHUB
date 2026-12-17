import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { AI_ATTACHMENT_ID_RE } from "@/shared/config/ai-agent";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** File AI tạo ra (docx/xlsx/pptx/pdf) — BFF gắn token rồi stream về; BE chỉ cho chủ phiên chat tải (khác → 404). */
export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!AI_ATTACHMENT_ID_RE.test(id)) {
    return NextResponse.json(
      { result: false, data: null, message: "Not found.", statusCode: 404 },
      { status: 404 },
    );
  }
  return forwardBackendBinary({ request, backendPath: BackendApiPaths.AI_CHAT.FILE(id) });
}
