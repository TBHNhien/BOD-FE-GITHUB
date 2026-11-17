import ky from "ky";
import { PATHS } from "@/shared/config/paths";
import { ApiRouters } from "./api-routes";

let refreshPromise: Promise<boolean> | null = null;

const tryRefreshSession = async (): Promise<boolean> => {
  if (!refreshPromise) {
    refreshPromise = fetch(ApiRouters.AUTH.REFRESH, {
      method: "POST",
      credentials: "same-origin",
    })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

const isAuthEndpoint = (url: string): boolean =>
  url.includes(ApiRouters.AUTH.LOGIN) ||
  url.includes(ApiRouters.AUTH.REFRESH) ||
  url.includes(ApiRouters.AUTH.LOGOUT);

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
        if (response.status !== 401 || retryCount > 0 || isAuthEndpoint(request.url)) {
          return response;
        }

        const refreshed = await tryRefreshSession();
        if (refreshed) {
          return ky.retry({ code: "TOKEN_REFRESHED" });
        }

        if (typeof window !== "undefined" && window.location.pathname !== PATHS.AUTH.LOGIN) {
          window.location.assign(PATHS.AUTH.LOGIN);
        }
        return response;
      },
    ],
  },
});
