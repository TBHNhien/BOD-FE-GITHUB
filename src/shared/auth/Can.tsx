"use client";

import type { ReactNode } from "react";
import type { PolicyCode } from "@/shared/config/policies";
import { usePermissions } from "./use-permissions";

interface CanProps {
  policy?: PolicyCode;
  anyOf?: readonly PolicyCode[];
  allOf?: readonly PolicyCode[];
  fallback?: ReactNode;
  children: ReactNode;
}

export const Can = ({ policy, anyOf, allOf, fallback = null, children }: CanProps) => {
  const { can, canAny, canAll } = usePermissions();

  const allowed = (() => {
    if (allOf && allOf.length > 0) return canAll(allOf);
    if (anyOf && anyOf.length > 0) return canAny(anyOf);
    if (policy) return can(policy);
    return true;
  })();

  if (!allowed) return <>{fallback}</>;
  return <>{children}</>;
};
