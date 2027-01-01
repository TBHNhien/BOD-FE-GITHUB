import { normalizeUserSalutation } from "@/shared/types/user-salutation";
import { toBackendLocale } from "@/i18n/config";
import type { cookies } from "next/headers";
import { DEFAULT_LOCALE, isAppLocale, LOCALE_COOKIE_NAME, type AppLocale } from "@/i18n/config";
import { BackendApiPaths } from "@/shared/api/api-routes";
import {
  REFRESH_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  SESSION_ONLY_COOKIE_NAME,
  type AuthUser,
} from "@/shared/auth/auth.types";
import { ENV, getServerEnv } from "@/shared/config/env";
import type { ApiResponse } from "@/shared/types/api.type";
import { getUserAvatarUrl } from "@/shared/utils/user-avatar";

type CookieStore = Awaited<ReturnType<typeof cookies>>;

export interface BackendTokenModel {
  accessToken: string;
  refreshToken: string;
  accessTokenExpireIn?: number;
  refreshTokenExpireIn?: number;
  accessTokenExpires?: string;
  refreshTokenExpires?: string;
}

export interface BackendLoginData {
  tokenModel?: BackendTokenModel | null;
  userId?: number | string;
  username?: string;
  email?: string;
  allowedRole?: string | null;
}

export interface BackendUserRoleDto {
  name?: string | null;
  normalizedName?: string | null;
}

export interface BackendUserGroupRoleDto {
  id?: number | string;
  name?: string | null;
  allowedPolicyCodes?: string[] | null;
}

export interface BackendMeData {
  id: number | string;
  username?: string | null;
  email?: string | null;
  fullName?: string | null;
  salutation?: unknown;
  firstName?: string | null;
  lastName?: string | null;
  avatar?: {
    id?: number | null;
  } | null;
  userRoles?: BackendUserRoleDto[] | null;
  userGroupRoles?: BackendUserGroupRoleDto[] | null;
  userAllowedPolicyCodes?: string[] | null;
}

interface BackendEnvelope<T> {
  result?: boolean;
  Result?: boolean;
  statusCode?: number;
  StatusCode?: number;
  message?: string | null;
  Message?: string | null;
  title?: string | null;
  detail?: string | null;
  errors?: unknown;
  errorCode?: string;
  traceId?: string;
  TraceId?: string;
  data?: T | null;
}

export type BackendMeOutcome =
  | { kind: "ok"; user: AuthUser }
  | { kind: "unauthorized"; status: 401 | 403; error: ApiResponse<null> }
  | { kind: "transient_error"; status: number; error: ApiResponse<null> };

export type BackendRefreshOutcome =
  | { kind: "ok"; tokens: BackendTokenModel }
  | { kind: "unauthorized"; status: 401 | 403; error: ApiResponse<null> }
  | { kind: "transient_error"; status: number; error: ApiResponse<null> };

const SUPER_ADMIN_ROLE_NAMES = new Set(["SUPERADMINISTRATOR", "SUPER_ADMIN", "SUPERADMIN"]);
const DEFAULT_ACCESS_MAX_AGE_SECONDS = 30 * 60;
const DEFAULT_REFRESH_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;
const RECENT_REFRESH_GRACE_MS = 4_000;
const BACKEND_TIMEOUT_MS = 15_000;

const inFlightRefreshes = new Map<string, Promise<BackendRefreshOutcome>>();
const recentRefreshGraceCache = new Map<string, { tokens: BackendTokenModel; expiresAt: number }>();

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const resolveAuthLocale = (cookieStore: CookieStore, request?: Request): AppLocale => {
  const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  if (isAppLocale(cookieLocale)) {
    return cookieLocale;
  }
  const acceptLang = request?.headers.get("accept-language")?.toLowerCase() ?? "";
  if (acceptLang.startsWith("en")) {
    return "en";
  }
  if (acceptLang.startsWith("zh")) {
    return "zh-CN";
  }
  return DEFAULT_LOCALE;
};

export const isHttpsRequest = (request: Request): boolean => {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) {
    return proto.split(",")[0]?.trim() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:" || ENV.IS_PROD;
  } catch {
    return ENV.IS_PROD;
  }
};

export const setBackendAuthCookies = (
  cookieStore: CookieStore,
  tokens: BackendTokenModel,
  isHttps: boolean,
  rememberMe = !cookieStore.has(SESSION_ONLY_COOKIE_NAME),
): void => {
  const accessMaxAge =
    typeof tokens.accessTokenExpireIn === "number" && tokens.accessTokenExpireIn > 0
      ? Math.max(60, Math.floor(tokens.accessTokenExpireIn))
      : DEFAULT_ACCESS_MAX_AGE_SECONDS;

  const refreshMaxAge =
    typeof tokens.refreshTokenExpireIn === "number" && tokens.refreshTokenExpireIn > 0
      ? Math.max(300, Math.floor(tokens.refreshTokenExpireIn))
      : DEFAULT_REFRESH_MAX_AGE_SECONDS;

  const baseCookieOptions = {
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax" as const,
    path: "/",
  };

  cookieStore.set(SESSION_COOKIE_NAME, tokens.accessToken, {
    ...baseCookieOptions,
    maxAge: rememberMe ? accessMaxAge : undefined,
  });

  cookieStore.set(REFRESH_COOKIE_NAME, tokens.refreshToken, {
    ...baseCookieOptions,
    maxAge: rememberMe ? refreshMaxAge : undefined,
  });
};

export const clearAuthCookies = (cookieStore: CookieStore): void => {
  cookieStore.delete(SESSION_COOKIE_NAME);
  cookieStore.delete(REFRESH_COOKIE_NAME);
  cookieStore.delete(SESSION_ONLY_COOKIE_NAME);
};

const resolveFullName = (me: BackendMeData): string => {
  const direct = me.fullName?.trim();
  if (direct) {
    return direct;
  }
  const combined = [me.lastName?.trim(), me.firstName?.trim()].filter(Boolean).join(" ");
  if (combined) {
    return combined;
  }
  if (me.username?.trim()) {
    return me.username.trim();
  }
  return me.email?.trim() || "Mebisoft User";
};

export const mapBackendMeToAuthUser = (
  me: BackendMeData,
  fallbackAllowedRole?: string | null,
): AuthUser => {
  const fullName = resolveFullName(me);
  const roles = Array.isArray(me.userRoles) ? me.userRoles : [];
  const isSuperAdmin = roles.some((role) => {
    const normalized = role.normalizedName?.trim().toUpperCase() ?? "";
    return SUPER_ADMIN_ROLE_NAMES.has(normalized);
  });

  const directRoleName = roles.find((r) => r.name?.trim())?.name?.trim();
  const roleName = directRoleName || fallbackAllowedRole?.trim() || undefined;
  const allowedPolicyCodes = Array.isArray(me.userAllowedPolicyCodes)
    ? me.userAllowedPolicyCodes.filter((code): code is string => typeof code === "string")
    : [];

  return {
    id: String(me.id),
    username: me.username?.trim() || undefined,
    fullName,
    salutation: normalizeUserSalutation(me.salutation),
    email: me.email?.trim() || "",
    avatarUrl: getUserAvatarUrl(me.id, me.avatar?.id),
    roleName,
    isSuperAdmin,
    allowedPolicyCodes,
    authSource: "backend",
  };
};

const fallbackStatusMessage = (status: number, locale: AppLocale): string => {
  if (locale === "en") {
    if (status === 400 || status === 422)
      return "Invalid credentials or input. Please check again.";
    if (status === 401) return "Your session has expired. Please sign in again.";
    if (status === 403) return "Your account does not have permission to access this system.";
    if (status === 429) return "Too many sign-in attempts (limit 5/min). Please try again shortly.";
    return "Unable to reach the BOD authentication server. Please try again.";
  }

  if (locale === "zh-CN") {
    if (status === 400 || status === 422) return "邮箱或密码不正确，请重新检查。";
    if (status === 401) return "登录会话无效或已过期。";
    if (status === 403) return "您的账户被拒绝访问或尚未获得授权。";
    if (status === 429) return "登录次数超出限制（每分钟最多 5 次），请几分钟后再试。";
    return "无法连接到 BOD 认证服务器，请稍后再试。";
  }

  if (status === 400 || status === 422) {
    return "Email hoặc mật khẩu chưa chính xác. Vui lòng kiểm tra lại.";
  }
  if (status === 401) {
    return "Phiên đăng nhập không hợp lệ hoặc đã hết hạn.";
  }
  if (status === 403) {
    return "Tài khoản của bạn bị từ chối truy cập hoặc chưa được cấp quyền.";
  }
  if (status === 429) {
    return "Bạn đã đăng nhập quá số lượt cho phép (tối đa 5 lượt/phút). Vui lòng thử lại sau ít phút.";
  }
  return "Không thể kết nối đến máy chủ xác thực BOD. Vui lòng thử lại sau.";
};

const GENERIC_HTTP_TITLES = new Set([
  "ok",
  "bad request",
  "unauthorized",
  "forbidden",
  "not found",
  "too many requests",
  "an error occurred",
  "the request could not be processed.",
  "one or more validation errors occurred.",
  "authentication is required.",
]);

const pickBestErrorMessage = (
  envelope: BackendEnvelope<unknown>,
  status: number,
  locale: AppLocale,
): string => {
  const candidates = [envelope.detail, envelope.message, envelope.Message];
  for (const candidate of candidates) {
    if (typeof candidate === "string") {
      const trimmed = candidate.trim();
      if (trimmed.length > 0 && !GENERIC_HTTP_TITLES.has(trimmed.toLowerCase())) {
        return trimmed;
      }
    }
  }

  if (typeof envelope.title === "string") {
    const trimmedTitle = envelope.title.trim();
    if (trimmedTitle.length > 0 && !GENERIC_HTTP_TITLES.has(trimmedTitle.toLowerCase())) {
      return trimmedTitle;
    }
  }

  return fallbackStatusMessage(status, locale);
};

export const normalizeBackendError = <T = null>(
  status: number,
  rawBody: unknown,
  locale: AppLocale,
): ApiResponse<T> => {
  const envelope: BackendEnvelope<unknown> = isRecord(rawBody) ? rawBody : {};
  const rawStatus = envelope.statusCode ?? envelope.StatusCode;
  const resolvedStatus = typeof rawStatus === "number" && rawStatus > 0 ? rawStatus : status;
  const message = pickBestErrorMessage(envelope, resolvedStatus, locale);
  const resolvedTraceId = envelope.traceId ?? envelope.TraceId;

  return {
    result: false,
    data: null as T,
    message,
    errors: envelope.errors,
    statusCode: resolvedStatus,
    errorCode: resolvedStatus === 403 ? "FORBIDDEN" : envelope.errorCode,
    traceId: typeof resolvedTraceId === "string" ? resolvedTraceId : undefined,
  };
};

export const buildNetworkErrorResponse = <T = null>(locale: AppLocale): ApiResponse<T> => ({
  result: false,
  data: null as T,
  message: fallbackStatusMessage(503, locale),
  statusCode: 503,
  errorCode: "UPSTREAM_UNAVAILABLE",
});

const safeParseJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

const buildBackendUrl = (path: string): string => `${getServerEnv().BACKEND_API_URL}${path}`;

const buildForwardedClientHeaders = (request?: Request): Record<string, string> => {
  if (!request) return {};
  const forwardedHeaders: Record<string, string> = {};

  const clientIp =
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim();

  if (clientIp) {
    forwardedHeaders["X-Forwarded-For"] = clientIp;
  }

  const userAgent = request.headers.get("user-agent")?.trim();
  if (userAgent) {
    forwardedHeaders["User-Agent"] = userAgent;
  }

  return forwardedHeaders;
};

export const postBackendLogin = async (
  email: string,
  password: string,
  locale: AppLocale,
  request?: Request,
): Promise<
  | { ok: true; tokens: BackendTokenModel; allowedRole?: string | null }
  | { ok: false; status: number; error: ApiResponse<null> }
> => {
  try {
    const response = await fetch(buildBackendUrl(BackendApiPaths.AUTH.LOGIN), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "Accept-Language": toBackendLocale(locale),
        ...buildForwardedClientHeaders(request),
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });

    const parsed = await safeParseJson(response);

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: normalizeBackendError(response.status, parsed, locale),
      };
    }

    const envelope = (isRecord(parsed) ? parsed : {}) as BackendEnvelope<BackendLoginData>;
    const tokens = envelope.data?.tokenModel;

    if (!envelope.result || !tokens?.accessToken || !tokens?.refreshToken) {
      return {
        ok: false,
        status: 502,
        error: normalizeBackendError(502, parsed, locale),
      };
    }

    return {
      ok: true,
      tokens,
      allowedRole: envelope.data?.allowedRole,
    };
  } catch {
    return {
      ok: false,
      status: 503,
      error: buildNetworkErrorResponse(locale),
    };
  }
};

/** Gọi BE `POST /users/me/change-password` bằng token vừa đăng nhập; BE thu hồi refresh token sau khi đổi. */
export const postBackendChangePassword = async (
  tokens: BackendTokenModel,
  passwords: { currentPassword: string; newPassword: string; confirmPassword: string },
  locale: AppLocale,
  request?: Request,
): Promise<{ ok: true } | { ok: false; status: number; error: ApiResponse<null> }> => {
  try {
    const response = await fetch(buildBackendUrl(BackendApiPaths.AUTH.CHANGE_PASSWORD), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "Accept-Language": toBackendLocale(locale),
        Authorization: `Bearer ${tokens.accessToken}`,
        ...buildForwardedClientHeaders(request),
      },
      body: JSON.stringify({ ...passwords, refreshToken: tokens.refreshToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });
    const parsed = await safeParseJson(response);
    const envelope = (isRecord(parsed) ? parsed : {}) as BackendEnvelope<unknown>;
    if (!response.ok || envelope.result === false) {
      const status = response.ok ? 400 : response.status;
      return { ok: false, status, error: normalizeBackendError(status, parsed, locale) };
    }
    return { ok: true };
  } catch {
    return { ok: false, status: 503, error: buildNetworkErrorResponse(locale) };
  }
};

export const fetchBackendMe = async (
  accessToken: string,
  locale: AppLocale,
  fallbackAllowedRole?: string | null,
): Promise<BackendMeOutcome> => {
  try {
    const response = await fetch(buildBackendUrl(BackendApiPaths.AUTH.ME), {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
        "Accept-Language": toBackendLocale(locale),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });

    const parsed = await safeParseJson(response);

    if (response.status === 401 || response.status === 403) {
      return {
        kind: "unauthorized",
        status: response.status,
        error: normalizeBackendError(response.status, parsed, locale),
      };
    }

    if (!response.ok) {
      return {
        kind: "transient_error",
        status: response.status,
        error: normalizeBackendError(response.status, parsed, locale),
      };
    }

    const envelope = (isRecord(parsed) ? parsed : {}) as BackendEnvelope<BackendMeData>;
    if (!envelope.result || !envelope.data || envelope.data.id === undefined) {
      return {
        kind: "transient_error",
        status: 502,
        error: normalizeBackendError(502, parsed, locale),
      };
    }

    return {
      kind: "ok",
      user: mapBackendMeToAuthUser(envelope.data, fallbackAllowedRole),
    };
  } catch {
    return {
      kind: "transient_error",
      status: 503,
      error: buildNetworkErrorResponse(locale),
    };
  }
};

const executeRefreshRequest = async (
  refreshToken: string,
  locale: AppLocale,
): Promise<BackendRefreshOutcome> => {
  try {
    const response = await fetch(buildBackendUrl(BackendApiPaths.AUTH.REFRESH_TOKEN), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "Accept-Language": toBackendLocale(locale),
      },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });

    const parsed = await safeParseJson(response);

    if (response.status === 400 || response.status === 401 || response.status === 403) {
      const normalizedStatus = response.status === 403 ? 403 : 401;
      return {
        kind: "unauthorized",
        status: normalizedStatus,
        error: normalizeBackendError(normalizedStatus, parsed, locale),
      };
    }

    if (!response.ok) {
      return {
        kind: "transient_error",
        status: response.status,
        error: normalizeBackendError(response.status, parsed, locale),
      };
    }

    const envelope = (isRecord(parsed) ? parsed : {}) as BackendEnvelope<BackendTokenModel>;
    if (!envelope.result || !envelope.data?.accessToken || !envelope.data?.refreshToken) {
      return {
        kind: "unauthorized",
        status: 401,
        error: normalizeBackendError(401, parsed, locale),
      };
    }

    return {
      kind: "ok",
      tokens: envelope.data,
    };
  } catch {
    return {
      kind: "transient_error",
      status: 503,
      error: buildNetworkErrorResponse(locale),
    };
  }
};

const pruneRecentRefreshCache = (now: number): void => {
  for (const [key, entry] of recentRefreshGraceCache.entries()) {
    if (entry.expiresAt <= now) {
      recentRefreshGraceCache.delete(key);
    }
  }
};

export const refreshBackendTokensDeduplicated = async (
  refreshToken: string,
  locale: AppLocale,
): Promise<BackendRefreshOutcome> => {
  const now = Date.now();
  pruneRecentRefreshCache(now);

  const cached = recentRefreshGraceCache.get(refreshToken);
  if (cached && cached.expiresAt > now) {
    return { kind: "ok", tokens: cached.tokens };
  }

  const existing = inFlightRefreshes.get(refreshToken);
  if (existing) {
    return existing;
  }

  const promise = executeRefreshRequest(refreshToken, locale)
    .then((outcome) => {
      if (outcome.kind === "ok") {
        recentRefreshGraceCache.set(refreshToken, {
          tokens: outcome.tokens,
          expiresAt: Date.now() + RECENT_REFRESH_GRACE_MS,
        });
      }
      return outcome;
    })
    .finally(() => {
      inFlightRefreshes.delete(refreshToken);
    });

  inFlightRefreshes.set(refreshToken, promise);
  return promise;
};

export const waitForInFlightRefresh = async (
  refreshToken: string,
): Promise<BackendTokenModel | null> => {
  const existing = inFlightRefreshes.get(refreshToken);
  if (!existing) {
    return null;
  }
  const outcome = await existing;
  return outcome.kind === "ok" ? outcome.tokens : null;
};

export const postBackendLogout = async (
  accessToken: string,
  refreshToken: string,
  locale: AppLocale,
): Promise<"ok" | "unauthorized" | "failed"> => {
  try {
    const response = await fetch(buildBackendUrl(BackendApiPaths.AUTH.LOGOUT), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "Accept-Language": toBackendLocale(locale),
      },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });

    if (response.status === 200 || response.status === 204) {
      return "ok";
    }
    if (response.status === 401) {
      return "unauthorized";
    }
    return "failed";
  } catch {
    return "failed";
  }
};

export const clearRecentRefreshGrace = (refreshToken?: string): void => {
  if (refreshToken) {
    recentRefreshGraceCache.delete(refreshToken);
  }
};
