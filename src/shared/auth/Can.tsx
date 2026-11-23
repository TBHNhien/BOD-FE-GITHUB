"use client";

import type { ReactNode } from "react";
import type { PolicyCode } from "@/shared/config/policies";
import { usePermissions } from "./use-permissions";

interface CanProps {
  policy?: PolicyCode;
  anyOf?: readonly PolicyCode[];
  allOf?: readonly PolicyCode[];
  /** Điều kiện bổ sung ngoài quyền (VD: form không ở chế độ chỉ xem). Mặc định `true`. */
  when?: boolean;
  fallback?: ReactNode;
  children: ReactNode;
}

export const Can = ({ policy, anyOf, allOf, when = true, fallback = null, children }: CanProps) => {
  const { can, canAny, canAll } = usePermissions();

  const allowed = (() => {
    if (!when) return false;
    if (allOf && allOf.length > 0) return canAll(allOf);
    if (anyOf && anyOf.length > 0) return canAny(anyOf);
    if (policy) return can(policy);
    return true;
  })();

  if (!allowed) return <>{fallback}</>;
  return <>{children}</>;
};
