"use client";

import type { ReactNode } from "react";
import { redirect, usePathname } from "next/navigation";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import { ErrorState } from "@/shared/components/feedback/ErrorState";
import { PageLoading } from "@/shared/components/feedback/Skeletons";
import { PATHS } from "@/shared/config/paths";
import type { PolicyCode } from "@/shared/config/policies";
import { findSettingsTab } from "@/shared/config/settings-groups";
import type { AuthUser } from "./auth.types";
import { useAuthStore } from "./use-auth-store";
import { usePermissions } from "./use-permissions";

interface PolicyGuardProps {
  policies?: readonly PolicyCode[];
  loadingFallback?: ReactNode;
  children: ReactNode;
}

export const PolicyGuard = ({ policies, loadingFallback, children }: PolicyGuardProps) => {
  const user = useAuthStore((s) => s.user);
  const isInitialized = useAuthStore((s) => s.isInitialized);
  const authError = useAuthStore((s) => s.authError);
  const setLoading = useAuthStore((s) => s.setLoading);
  const setUser = useAuthStore((s) => s.setUser);
  const setAuthError = useAuthStore((s) => s.setAuthError);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const { canAny } = usePermissions();
  const pathname = usePathname();

  const handleRetrySession = async () => {
    setLoading();
    try {
      const res = await callApi<AuthUser>(ApiRouters.AUTH.ME);
      if (res.result && res.data) {
        setUser(res.data);
        return;
      }
      if (res.statusCode === 401 || res.statusCode === 403) {
        clearAuth();
        if (typeof window !== "undefined") {
          window.location.assign(PATHS.AUTH.LOGIN);
        }
        return;
      }
      setAuthError({
        statusCode: res.statusCode || 503,
        message: res.message,
      });
    } catch {
      setAuthError({
        statusCode: 503,
        message: "labels.common.cannotConnectToTheAuthenticationServerPlease",
      });
    }
  };

  if (!policies || policies.length === 0) {
    return <>{children}</>;
  }

  if (!isInitialized) {
    return <>{loadingFallback ?? <PageLoading withHeader />}</>;
  }

  if (!user && authError) {
    return <ErrorState error={authError} onRetry={() => void handleRetrySession()} />;
  }

  if (!canAny(policies)) {
    return <ErrorState error={{ statusCode: 403, errorCode: "FORBIDDEN" }} />;
  }

  // Màn Cấu Hình Hệ Thống: chỉ có quyền xem báo cáo thì không vào được.
  const settingsTab = findSettingsTab(pathname);
  if (settingsTab && !canAny(settingsTab.manage)) {
    const id = /\/(\d+)$/.exec(pathname)?.[1];
    if (id && settingsTab.viewDetail) redirect(settingsTab.viewDetail(id));
    return <ErrorState error={{ statusCode: 403, errorCode: "FORBIDDEN" }} />;
  }

  return <>{children}</>;
};
