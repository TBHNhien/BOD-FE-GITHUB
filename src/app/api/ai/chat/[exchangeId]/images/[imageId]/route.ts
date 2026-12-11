import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ exchangeId: string; imageId: string }>;
}

const NUMERIC_ID = /^\d+$/;

/** Ảnh chat lưu private ở BE — BFF gắn token rồi stream về; BE chỉ cho chủ lượt chat tải (khác → 404). */
export async function GET(request: NextRequest, context: RouteContext) {
  const { exchangeId, imageId } = await context.params;
  if (!NUMERIC_ID.test(exchangeId) || !NUMERIC_ID.test(imageId)) {
    return NextResponse.json(
      { result: false, data: null, message: "Not found.", statusCode: 404 },
      { status: 404 },
    );
  }
  return forwardBackendBinary({
    request,
    backendPath: BackendApiPaths.AI_CHAT.IMAGE(exchangeId, imageId),
  });
}
