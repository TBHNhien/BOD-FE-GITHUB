import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { AppSidebar } from "@/app/_components/AppSidebar";
import { AuthSyncWatcher } from "@/app/_components/AuthSyncWatcher";
import { MobileTopbar } from "@/app/_components/MobileTopbar";
import { fetchBackendMe, resolveAuthLocale } from "@/app/api/auth/_backend-auth";
import { buildDemoUser } from "@/app/api/auth/_session";
import {
  ROLE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  type AuthUser,
  type DemoRoleKey,
} from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const { IS_BACKEND_AUTH } = getServerEnv();

  let initialUser: AuthUser | null = null;

  if (IS_BACKEND_AUTH) {
    if (accessToken) {
      const locale = resolveAuthLocale(cookieStore);
      const meOutcome = await fetchBackendMe(accessToken, locale);
      if (meOutcome.kind === "ok") {
        initialUser = meOutcome.user;
      }
    }
  } else if (accessToken) {
    const rawRole = cookieStore.get(ROLE_COOKIE_NAME)?.value;
    const roleKey: DemoRoleKey = rawRole === "viewer" ? "viewer" : "bod";
    initialUser = buildDemoUser(roleKey);
  }

  return (
    <div className="bg-background flex min-h-dvh flex-col lg:flex-row">
      <AuthSyncWatcher initialUser={initialUser} />
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopbar />
        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-7">{children}</main>
      </div>
    </div>
  );
}
