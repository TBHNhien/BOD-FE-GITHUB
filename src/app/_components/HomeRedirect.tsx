"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { resolveHomeHref } from "@/app/_config/navigation";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { usePermissions } from "@/shared/auth/use-permissions";
import { PATHS } from "@/shared/config/paths";

interface HomeRedirectProps {
  fallback: ReactNode;
  children: ReactNode;
}

/** Trang chủ là màn Điều Hành: tài khoản không có quyền xem thì chuyển sang màn đầu tiên xem được. */
export const HomeRedirect = ({ fallback, children }: HomeRedirectProps) => {
  const router = useRouter();
  const hasUser = useAuthStore((s) => Boolean(s.user));
  const { can } = usePermissions();
  const href = hasUser ? resolveHomeHref(can) : PATHS.HOME;
  const shouldRedirect = href !== PATHS.HOME;

  useEffect(() => {
    if (shouldRedirect) router.replace(href);
  }, [href, router, shouldRedirect]);

  return <>{shouldRedirect ? fallback : children}</>;
};
