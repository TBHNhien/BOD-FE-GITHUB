import ky from "ky";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { PATHS } from "@/shared/config/paths";
import { ApiRouters } from "./api-routes";

type ClientRefreshResult = "ok" | "unauthorized" | "transient_error";

let refreshPromise: Promise<ClientRefreshResult> | null = null;
let isLoggingOut = false;

export const prepareForLogout = async (): Promise<void> => {
  isLoggingOut = true;
  if (refreshPromise) {
    try {
      await refreshPromise;
    } catch {
      // Ignore refresh error right before logout
    }
  }
};

export const resetLogoutGuard = (): void => {
  isLoggingOut = false;
};

const tryRefreshSession = async (): Promise<ClientRefreshResult> => {
  if (isLoggingOut) {
    return "unauthorized";
  }

  if (!refreshPromise) {
    refreshPromise = fetch(ApiRouters.AUTH.REFRESH, {
      method: "POST",
      credentials: "same-origin",
    })
      .then((res): ClientRefreshResult => {
        if (res.ok) return "ok";
        if (res.status === 401 || res.status === 403) return "unauthorized";
        return "transient_error";
      })
      .catch((): ClientRefreshResult => "transient_error")
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

const isAuthEndpoint = (url: string): boolean =>
  url.includes(ApiRouters.AUTH.LOGIN) ||
  url.includes(ApiRouters.AUTH.REFRESH) ||
  url.includes(ApiRouters.AUTH.LOGOUT) ||
  url.includes(ApiRouters.AUTH.ME);

export const httpClient = ky.create({
  timeout: 30_000,
  credentials: "same-origin",
  retry: { limit: 1, methods: ["get", "post", "put", "patch", "delete"], statusCodes: [] },
  throwHttpErrors: false,
  hooks: {
    beforeRequest: [
      ({ request }) => {
        request.headers.set("Accept", "application/json");
      },
    ],
    afterResponse: [
      async ({ request, response, retryCount }) => {
        if (
          response.status !== 401 ||
          retryCount > 0 ||
          isLoggingOut ||
          isAuthEndpoint(request.url)
        ) {
          return response;
        }

        const refreshOutcome = await tryRefreshSession();
        if (refreshOutcome === "ok") {
          return ky.retry({ code: "TOKEN_REFRESHED" });
        }

        if (refreshOutcome === "unauthorized") {
          useAuthStore.getState().clearAuth();
          if (typeof window !== "undefined" && window.location.pathname !== PATHS.AUTH.LOGIN) {
            window.location.assign(PATHS.AUTH.LOGIN);
          }
        }

        return response;
      },
    ],
  },
});
