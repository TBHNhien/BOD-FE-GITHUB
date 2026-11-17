"use client";

import { useCallback, useEffect } from "react";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { AuthUser } from "@/shared/auth/auth.types";
import { useAuthStore } from "@/shared/auth/use-auth-store";

interface AuthSyncWatcherProps {
  initialUser: AuthUser | null;
}

const SYNC_INTERVAL_MS = 5 * 60 * 1000;

export const AuthSyncWatcher = ({ initialUser }: AuthSyncWatcherProps) => {
  const setUser = useAuthStore((s) => s.setUser);

  const syncCurrentUser = useCallback(async () => {
    try {
      const res = await callApi<AuthUser>(ApiRouters.AUTH.ME);
      if (res.result && res.data) {
        setUser(res.data);
      }
    } catch {
      // Silent background sync
    }
  }, [setUser]);

  useEffect(() => {
    if (initialUser) {
      setUser(initialUser);
    } else {
      void syncCurrentUser();
    }
  }, [initialUser, setUser, syncCurrentUser]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void syncCurrentUser();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    const timer = window.setInterval(() => {
      void syncCurrentUser();
    }, SYNC_INTERVAL_MS);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.clearInterval(timer);
    };
  }, [syncCurrentUser]);

  return null;
};
