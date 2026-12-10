import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { AppLocale } from "@/i18n/config";
import {
  buildNetworkErrorResponse,
  clearAuthCookies,
  isHttpsRequest,
  normalizeBackendError,
  refreshBackendTokensDeduplicated,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "@/app/api/auth/_backend-auth";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";
import type { ApiResponse } from "@/shared/types/api.type";

const UPSTREAM_TIMEOUT_MS = 20_000;

export interface ForwardBackendOptions<TRaw = unknown, TOut = TRaw> {
  request: Request;
  backendPath: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  /**
   * Dùng khi body là ReadableStream (upload file lớn) — phải chứa multipart boundary nếu là
   * multipart/form-data. Truyền `request.headers.get("content-type")` ở route handler.
   * Khi set, body KHÔNG được buffer trước (đừng dùng `await request.formData()`).
   */
  bodyContentType?: string;
  successMessage?: string;
  conflictField?: string;
  /** Thông báo thay cho message gốc khi BE trả 409 (BE có thể trả tiếng Anh). */
  conflictMessage?: string;
  transformData?: (rawData: TRaw) => TOut;
  /** Ghi đè timeout gọi BE (mặc định 20s) — cho API chờ dịch vụ ngoài lâu như AI chat. */
  timeoutMs?: number;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const buildForwardedHeaders = (
  request: Request,
  accessToken: string,
  locale: AppLocale,
  hasJsonBody: boolean,
  contentType?: string,
): Record<string, string> => {
  const headers: Record<string, string> = {
    Accept: "application/json",
    Authorization: `Bearer ${accessToken}`,
    "Accept-Language": locale,
  };

  if (contentType) {
    headers["Content-Type"] = contentType;
  } else if (hasJsonBody) {
    headers["Content-Type"] = "application/json";
  }

  const clientIp =
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim();

  if (clientIp) {
    headers["X-Forwarded-For"] = clientIp;
  }

  const userAgent = request.headers.get("user-agent")?.trim();
  if (userAgent) {
    headers["User-Agent"] = userAgent;
  }

  return headers;
};

const resolveRequestBody = (body: unknown, hasBody: boolean): BodyInit | undefined => {
  if (!hasBody) return undefined;
  if (body instanceof FormData) return body;
  if (body instanceof ReadableStream) return body as BodyInit;
  return JSON.stringify(body);
};

const safeParseBody = async (
  response: Response,
): Promise<{ hasBody: boolean; parsed: unknown }> => {
  const rawText = await response.text();
  if (!rawText || rawText.trim().length === 0) {
    return { hasBody: false, parsed: null };
  }
  try {
    return { hasBody: true, parsed: JSON.parse(rawText) as unknown };
  } catch {
    return { hasBody: true, parsed: null };
  }
};

export const forwardBackendJson = async <TRaw = unknown, TOut = TRaw>(
  options: ForwardBackendOptions<TRaw, TOut>,
): Promise<NextResponse<ApiResponse<TOut | null>>> => {
  const {
    request,
    backendPath,
    method = "GET",
    body,
    bodyContentType,
    successMessage,
    conflictField,
    conflictMessage,
    transformData,
    timeoutMs = UPSTREAM_TIMEOUT_MS,
  } = options;

  const cookieStore = await cookies();
  const locale = resolveAuthLocale(cookieStore, request);
  const isHttps = isHttpsRequest(request);
  const { BACKEND_API_URL } = getServerEnv();

  let accessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const refreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: locale === "en" ? "Authentication required." : "Vui lòng đăng nhập để tiếp tục.",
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

  const hasRequestBody = method !== "GET" && body !== undefined;
  const isFormData = body instanceof FormData;
  const isStream = body instanceof ReadableStream;
  const hasJsonBody = hasRequestBody && !isFormData && !isStream;
  const serializedBody = resolveRequestBody(body, hasRequestBody);
  const targetUrl = `${BACKEND_API_URL}${backendPath}`;

  const sendOnce = async (token: string): Promise<Response> =>
    fetch(targetUrl, {
      method,
      headers: buildForwardedHeaders(request, token, locale, hasJsonBody, bodyContentType),
      body: serializedBody,
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
      // duplex required by Node.js when body is a ReadableStream
      ...(isStream ? { duplex: "half" } : {}),
    } as RequestInit);

  let upstreamResponse: Response;
  try {
    upstreamResponse = await sendOnce(accessToken!);
  } catch {
    return NextResponse.json(buildNetworkErrorResponse(locale), { status: 503 });
  }

  if (upstreamResponse.status === 401 && !alreadyRefreshed && refreshToken) {
    const refreshOutcome = await refreshBackendTokensDeduplicated(refreshToken, locale);
    if (refreshOutcome.kind === "unauthorized") {
      clearAuthCookies(cookieStore);
      return NextResponse.json(refreshOutcome.error, { status: 401 });
    }
    if (refreshOutcome.kind === "transient_error") {
      return NextResponse.json(refreshOutcome.error, { status: refreshOutcome.status });
    }

    setBackendAuthCookies(cookieStore, refreshOutcome.tokens, isHttps);

    try {
      upstreamResponse = await sendOnce(refreshOutcome.tokens.accessToken);
    } catch {
      return NextResponse.json(buildNetworkErrorResponse(locale), { status: 503 });
    }
  }

  const { hasBody, parsed } = await safeParseBody(upstreamResponse);

  if (!upstreamResponse.ok) {
    if (upstreamResponse.status === 401) {
      clearAuthCookies(cookieStore);
    }

    const normalized = normalizeBackendError<null>(upstreamResponse.status, parsed, locale);

    if (upstreamResponse.status === 409 && conflictMessage) {
      normalized.message = conflictMessage;
      normalized.errors = undefined;
    }

    if (upstreamResponse.status === 409 && conflictField && !normalized.errors) {
      normalized.errors = [{ field: conflictField, message: normalized.message }];
    }

    return NextResponse.json(normalized, { status: normalized.statusCode });
  }

  if (!hasBody || upstreamResponse.status === 204) {
    const defaultSuccess = locale === "en" ? "Completed successfully." : "Thực hiện thành công.";
    return NextResponse.json(
      {
        result: true,
        data: null,
        message: successMessage ?? defaultSuccess,
        statusCode: 200,
      },
      { status: 200 },
    );
  }

  if (isRecord(parsed) && "result" in parsed && typeof parsed.result === "boolean") {
    const rawData = (parsed.data ?? null) as TRaw;
    const finalData =
      rawData !== null && transformData ? transformData(rawData) : (rawData as unknown as TOut);
    const resolvedMessage =
      typeof parsed.message === "string" && parsed.message.trim().length > 0
        ? parsed.message
        : (successMessage ?? "OK");

    return NextResponse.json(
      {
        result: parsed.result,
        data: finalData,
        message: resolvedMessage,
        statusCode: typeof parsed.statusCode === "number" ? parsed.statusCode : 200,
        traceId: typeof parsed.traceId === "string" ? parsed.traceId : undefined,
      },
      { status: 200 },
    );
  }

  const transformedDirect = transformData
    ? transformData(parsed as TRaw)
    : (parsed as unknown as TOut);

  return NextResponse.json(
    {
      result: true,
      data: transformedDirect,
      message: successMessage ?? "OK",
      statusCode: 200,
    },
    { status: 200 },
  );
};
