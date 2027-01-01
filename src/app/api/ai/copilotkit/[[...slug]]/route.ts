import { formatUserDisplayName } from "@/shared/types/user-salutation";
import { toBackendLocale } from "@/i18n/config";
import { pickByLocale } from "@/i18n/config";
import { HttpAgent, type HttpAgentFetchFn } from "@ag-ui/client";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  type CopilotRuntimeOptions,
} from "@copilotkit/runtime/v2";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  clearAuthCookies,
  fetchBackendMe,
  isHttpsRequest,
  refreshBackendTokensDeduplicated,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "@/app/api/auth/_backend-auth";
import { ApiRouters, BackendApiPaths } from "@/shared/api/api-routes";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import { BOD_AI_AGENT_ID } from "@/shared/config/ai-agent";
import { getServerEnv } from "@/shared/config/env";
import { ActiveRunRunner } from "../_active-run-runner";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const resolveClientIp = (request: Request): string | undefined =>
  request.headers.get("cf-connecting-ip")?.trim() ||
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
  request.headers.get("x-real-ip")?.trim() ||
  undefined;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Chuyển đổi part ảnh / tài liệu chuẩn AG-UI v1.0 (`{ type: "image" | "document", source }`) sang dạng `binary` / `image_url`
 * mà `AiChatClient.ConvertAgUiContent` trên `bod-api` hiện đang đọc. Không động chạm nếu payload không chứa ảnh.
 */
const adaptAgUiImagesForBackend = (
  body: BodyInit | null | undefined,
): BodyInit | null | undefined => {
  if (
    typeof body !== "string" ||
    !(body.includes('"type":"image"') || body.includes('"type":"document"'))
  ) {
    return body;
  }
  try {
    const parsed: unknown = JSON.parse(body);
    if (!isRecord(parsed) || !Array.isArray(parsed.messages)) return body;

    let changed = false;
    const adaptedMessages = parsed.messages.map((msg) => {
      if (!isRecord(msg) || !Array.isArray(msg.content)) return msg;

      let msgChanged = false;
      const adaptedParts = msg.content.map((part) => {
        if (!isRecord(part) || !isRecord(part.source)) return part;
        if (part.type !== "image" && part.type !== "document") return part;

        const { type: sourceType, value, mimeType } = part.source;
        if (sourceType === "data" && typeof value === "string" && typeof mimeType === "string") {
          msgChanged = true;
          const filename =
            isRecord(part.metadata) && typeof part.metadata.filename === "string"
              ? part.metadata.filename
              : undefined;
          // BE đọc `binary` + `filename` (tài liệu PDF/Office/text) giống ảnh.
          return { type: "binary", mimeType, data: value, filename };
        }
        if (part.type === "document") return part;
        if (sourceType === "url" && typeof value === "string") {
          msgChanged = true;
          return { type: "image_url", image_url: { url: value } };
        }
        return part;
      });

      if (!msgChanged) return msg;
      changed = true;
      return { ...msg, content: adaptedParts };
    });

    return changed ? JSON.stringify({ ...parsed, messages: adaptedMessages }) : body;
  } catch {
    return body;
  }
};

/**
 * BFF CopilotKit Runtime (AG-UI + SSE):
 * - Xác thực phiên người dùng bằng HTTP-only cookie (`SESSION_COOKIE_NAME` / `REFRESH_COOKIE_NAME`).
 * - Ủy quyền sang `bod-api` (`BackendApiPaths.AI_CHAT.AGUI` hoặc `AI_AGUI_UPSTREAM_URL`) qua `HttpAgent`
 *   với `Authorization: Bearer <accessToken>`, `Accept-Language` và auto-refresh khi token hết hạn.
 * - `bod-api` giữ trách nhiệm xác thực quyền `Ai.Chat`, đính `X-BOD-MCP-Token`, và stream SSE AG-UI từ `ai-agents`.
 */
const handleCopilotRequest = async (request: Request): Promise<Response> => {
  const cookieStore = await cookies();
  // Không truyền `request`: thẻ duyệt do BE soạn phải cùng ngôn ngữ với trang (cookie), không theo ngôn ngữ trình duyệt.
  const locale = resolveAuthLocale(cookieStore);
  const isHttps = isHttpsRequest(request);
  const { BACKEND_API_URL, AI_AGUI_UPSTREAM_URL } = getServerEnv();

  let accessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const refreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: pickByLocale(locale, {
          vi: "Vui lòng đăng nhập để tiếp tục.",
          en: "Authentication required.",
          "zh-CN": "请先登录后再继续。",
        }),
        statusCode: 401,
      },
      { status: 401 },
    );
  }

  let alreadyRefreshed = false;

  if (!accessToken && refreshToken) {
    const preRefresh = await refreshBackendTokensDeduplicated(refreshToken, locale);
    if (preRefresh.kind === "unauthorized") {
      clearAuthCookies(cookieStore);
      return NextResponse.json(preRefresh.error, { status: 401 });
    }
    if (preRefresh.kind === "transient_error") {
      return NextResponse.json(preRefresh.error, { status: preRefresh.status });
    }
    setBackendAuthCookies(cookieStore, preRefresh.tokens, isHttps);
    accessToken = preRefresh.tokens.accessToken;
    alreadyRefreshed = true;
  }

  const upstreamUrl = AI_AGUI_UPSTREAM_URL ?? `${BACKEND_API_URL}${BackendApiPaths.AI_CHAT.STREAM}`;
  const clientIp = resolveClientIp(request);
  const userAgent = request.headers.get("user-agent")?.trim();

  const buildUpstreamHeaders = (token: string, existing?: HeadersInit): Headers => {
    const headers = new Headers(existing);
    headers.set("Authorization", `Bearer ${token}`);
    headers.set("Accept-Language", toBackendLocale(locale));
    if (clientIp) {
      headers.set("X-Forwarded-For", clientIp);
    }
    if (userAgent) {
      headers.set("User-Agent", userAgent);
    }
    return headers;
  };

  let currentToken = accessToken!;

  /** Làm mới phiên, nhiều nhất một lần mỗi request. `false` khi không có token mới. */
  const refreshSession = async (): Promise<boolean> => {
    if (alreadyRefreshed || !refreshToken) return false;
    const refreshOutcome = await refreshBackendTokensDeduplicated(refreshToken, locale);
    alreadyRefreshed = true;

    if (refreshOutcome.kind !== "ok") {
      if (refreshOutcome.kind === "unauthorized") {
        try {
          clearAuthCookies(cookieStore);
        } catch {
          // Bỏ qua nếu response headers đã được gửi đi.
        }
      }
      return false;
    }

    currentToken = refreshOutcome.tokens.accessToken;
    try {
      setBackendAuthCookies(cookieStore, refreshOutcome.tokens, isHttps);
    } catch {
      // Bỏ qua nếu response headers đã được gửi đi.
    }
    return true;
  };

  const authenticatedFetch: HttpAgentFetchFn = async (url, requestInit) => {
    const adaptedBody = adaptAgUiImagesForBackend(requestInit.body);
    const firstResponse = await fetch(url, {
      ...requestInit,
      body: adaptedBody,
      headers: buildUpstreamHeaders(currentToken, requestInit.headers),
      cache: "no-store",
    });

    if (firstResponse.status !== 401 || !(await refreshSession())) {
      return firstResponse;
    }

    return fetch(url, {
      ...requestInit,
      body: adaptedBody,
      headers: buildUpstreamHeaders(currentToken, requestInit.headers),
      cache: "no-store",
    });
  };

  // Lượt đang chạy có thể xem lại qua `connect`, nên phải biết chắc ai đang hỏi: cookie chưa được `bod-api` kiểm tra.
  const identifyUser = async () => {
    let me = await fetchBackendMe(currentToken, locale);
    if (me.kind === "unauthorized" && (await refreshSession())) {
      me = await fetchBackendMe(currentToken, locale);
    }
    if (me.kind !== "ok") throw new Error(`Cannot identify the user: ${me.kind} ${me.status}`);
    return { id: String(me.user.id), name: formatUserDisplayName(me.user) };
  };

  const bodAgent = new HttpAgent({
    agentId: BOD_AI_AGENT_ID,
    description: "Mebisoft BOD Sales AI Assistant",
    url: upstreamUrl,
    headers: {
      Authorization: `Bearer ${currentToken}`,
      "Accept-Language": toBackendLocale(locale),
    },
    fetch: authenticatedFetch,
  });

  // pnpm tách 2 bản peer `@ag-ui/client@1.0.5` theo zod@4 (project) và zod@3 (@copilotkit/runtime).
  // Runtime dùng chung class nhưng TS so sánh nominal private `_threadId` nên bridge qua kiểu `agents` của CopilotRuntimeOptions.
  const runtimeAgents = {
    [BOD_AI_AGENT_ID]: bodAgent,
  } as unknown as CopilotRuntimeOptions["agents"];

  const copilotRuntime = new CopilotRuntime({
    agents: runtimeAgents,
    runner: new ActiveRunRunner(),
    identifyUser,
    sseKeepAliveIntervalSeconds: 15,
  });

  const runtimeHandler = createCopilotRuntimeHandler({
    runtime: copilotRuntime,
    basePath: ApiRouters.AI_CHAT.COPILOTKIT,
    mode: "multi-route",
  });

  const response = await runtimeHandler(request);
  if (response.headers.get("content-type")?.includes("text/event-stream")) {
    const sseHeaders = new Headers(response.headers);
    sseHeaders.set("Cache-Control", "no-cache, no-store");
    sseHeaders.set("X-Accel-Buffering", "no");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: sseHeaders,
    });
  }
  return response;
};

export async function GET(request: Request) {
  return handleCopilotRequest(request);
}

export async function POST(request: Request) {
  return handleCopilotRequest(request);
}
