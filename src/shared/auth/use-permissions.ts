"use client";

import { useCallback, useMemo } from "react";
import type { PolicyCode } from "@/shared/config/policies";
import { useAuthStore } from "./use-auth-store";

export const usePermissions = () => {
  const user = useAuthStore((s) => s.user);

  const normalizedAllowedSet = useMemo(() => {
    const list = user?.allowedPolicyCodes ?? [];
    return new Set(list.map((code) => code.toLowerCase()));
  }, [user?.allowedPolicyCodes]);

  const isSuperAdmin = Boolean(user?.isSuperAdmin);

  const can = useCallback(
    (policy: PolicyCode): boolean => {
      if (!user) return false;
      if (isSuperAdmin) return true;
      return normalizedAllowedSet.has(policy.toLowerCase());
    },
    [isSuperAdmin, normalizedAllowedSet, user],
  );

  const canAny = useCallback(
    (policies?: readonly PolicyCode[]): boolean => {
      if (!policies || policies.length === 0) return true;
      if (!user) return false;
      if (isSuperAdmin) return true;
      return policies.some((p) => normalizedAllowedSet.has(p.toLowerCase()));
    },
    [isSuperAdmin, normalizedAllowedSet, user],
  );

  const canAll = useCallback(
    (policies?: readonly PolicyCode[]): boolean => {
      if (!policies || policies.length === 0) return true;
      if (!user) return false;
      if (isSuperAdmin) return true;
      return policies.every((p) => normalizedAllowedSet.has(p.toLowerCase()));
    },
    [isSuperAdmin, normalizedAllowedSet, user],
  );

  return {
    can,
    canAny,
    canAll,
    isSuperAdmin,
  };
};
