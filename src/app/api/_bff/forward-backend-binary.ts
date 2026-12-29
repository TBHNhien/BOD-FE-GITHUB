import { toBackendLocale } from "@/i18n/config";
import { pickByLocale } from "@/i18n/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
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

const UPSTREAM_TIMEOUT_MS = 60_000;
const PASSTHROUGH_HEADERS = ["content-type", "content-disposition", "content-length"] as const;

const safeParseJson = async (response: Response): Promise<unknown> => {
  try {
    return (await response.json()) as unknown;
  } catch {
    return null;
  }
};

export const forwardBackendBinary = async (options: {
  request: Request;
  backendPath: string;
}): Promise<Response> => {
  const { request, backendPath } = options;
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

  const targetUrl = `${BACKEND_API_URL}${backendPath}`;
  const sendOnce = (token: string): Promise<Response> =>
    fetch(targetUrl, {
      method: "GET",
      headers: {
        Accept: "*/*",
        Authorization: `Bearer ${token}`,
        "Accept-Language": toBackendLocale(locale),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

  let upstream: Response;
  try {
    upstream = await sendOnce(accessToken!);
  } catch {
    return NextResponse.json(buildNetworkErrorResponse(locale), { status: 503 });
  }

  if (upstream.status === 401 && !alreadyRefreshed && refreshToken) {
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
      upstream = await sendOnce(refreshOutcome.tokens.accessToken);
    } catch {
      return NextResponse.json(buildNetworkErrorResponse(locale), { status: 503 });
    }
  }

  if (!upstream.ok) {
    if (upstream.status === 401) clearAuthCookies(cookieStore);
    const normalized = normalizeBackendError<null>(
      upstream.status,
      await safeParseJson(upstream),
      locale,
    );
    return NextResponse.json(normalized, { status: normalized.statusCode });
  }

  const headers = new Headers();
  const isFetchBlob = request.headers.get("x-bod-blob") === "1";

  if (isFetchBlob) {
    // Ẩn MIME `application/pdf` & `Content-Disposition: ...pdf` trên đường truyền HTTP thuần
    // để trình bắt link Windows (IDM Winsock) không chặn response trả về 204 No Content.
    const realContentType = upstream.headers.get("content-type");
    if (realContentType) headers.set("x-bod-mime", realContentType);
    headers.set("content-type", "application/x-bod-data");
    const contentLength = upstream.headers.get("content-length");
    if (contentLength) headers.set("content-length", contentLength);
  } else {
    for (const name of PASSTHROUGH_HEADERS) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }
  }
  headers.set("Cache-Control", "private, no-store");

  return new Response(upstream.body, { status: 200, headers });
};
