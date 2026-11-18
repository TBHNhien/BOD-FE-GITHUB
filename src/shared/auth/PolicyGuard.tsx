"use client";

import type { ReactNode } from "react";
import { ErrorState } from "@/shared/components/feedback/ErrorState";
import { PageLoading } from "@/shared/components/feedback/Skeletons";
import type { PolicyCode } from "@/shared/config/policies";
import { useAuthStore } from "./use-auth-store";
import { usePermissions } from "./use-permissions";

interface PolicyGuardProps {
  policies?: readonly PolicyCode[];
  loadingFallback?: ReactNode;
  children: ReactNode;
}

export const PolicyGuard = ({ policies, loadingFallback, children }: PolicyGuardProps) => {
  const isInitialized = useAuthStore((s) => s.isInitialized);
  const { canAny } = usePermissions();

  if (!policies || policies.length === 0) {
    return <>{children}</>;
  }

  if (!isInitialized) {
    return <>{loadingFallback ?? <PageLoading withHeader />}</>;
  }

  if (!canAny(policies)) {
    return <ErrorState error={{ statusCode: 403, errorCode: "FORBIDDEN" }} />;
  }

  return <>{children}</>;
};
