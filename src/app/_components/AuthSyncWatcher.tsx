"use client";

import { useCallback, useEffect } from "react";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { AuthUser } from "@/shared/auth/auth.types";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { PATHS } from "@/shared/config/paths";

interface AuthSyncWatcherProps {
  initialUser: AuthUser | null;
}

const SYNC_INTERVAL_MS = 5 * 60 * 1000;

export const AuthSyncWatcher = ({ initialUser }: AuthSyncWatcherProps) => {
  const setUser = useAuthStore((s) => s.setUser);
  const setLoading = useAuthStore((s) => s.setLoading);
  const setAuthError = useAuthStore((s) => s.setAuthError);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const syncCurrentUser = useCallback(
    async (isInitialBoot = false) => {
      const epochAtStart = useAuthStore.getState().sessionEpoch;
      if (isInitialBoot && !useAuthStore.getState().user) {
        setLoading();
      }

      try {
        const res = await callApi<AuthUser>(ApiRouters.AUTH.ME);

        if (useAuthStore.getState().sessionEpoch !== epochAtStart) {
          return;
        }

        if (res.result && res.data) {
          setUser(res.data);
          return;
        }

        if (res.statusCode === 401 || res.statusCode === 403) {
          clearAuth();
          if (typeof window !== "undefined" && window.location.pathname !== PATHS.AUTH.LOGIN) {
            window.location.assign(PATHS.AUTH.LOGIN);
          }
          return;
        }

        if (!useAuthStore.getState().user) {
          setAuthError({
            statusCode: res.statusCode || 503,
            message: res.message,
          });
        }
      } catch {
        if (useAuthStore.getState().sessionEpoch !== epochAtStart) {
          return;
        }
        if (!useAuthStore.getState().user) {
          setAuthError({
            statusCode: 503,
            message: "labels.common.cannotConnectToTheAuthenticationServerPlease",
          });
        }
      }
    },
    [clearAuth, setAuthError, setLoading, setUser],
  );

  useEffect(() => {
    if (initialUser) {
      setUser(initialUser);
    } else {
      void syncCurrentUser(true);
    }
  }, [initialUser, setUser, syncCurrentUser]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void syncCurrentUser(false);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    const timer = window.setInterval(() => {
      void syncCurrentUser(false);
    }, SYNC_INTERVAL_MS);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.clearInterval(timer);
    };
  }, [syncCurrentUser]);

  return null;
};
