import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { AppSidebar } from "@/app/_components/AppSidebar";
import { AuthSyncWatcher } from "@/app/_components/AuthSyncWatcher";
import { MobileTopbar } from "@/app/_components/MobileTopbar";
import { fetchBackendMe, resolveAuthLocale } from "@/app/api/auth/_backend-auth";
import { SESSION_COOKIE_NAME, type AuthUser } from "@/shared/auth/auth.types";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  let initialUser: AuthUser | null = null;

  if (accessToken) {
    const meOutcome = await fetchBackendMe(accessToken, resolveAuthLocale(cookieStore));
    if (meOutcome.kind === "ok") {
      initialUser = meOutcome.user;
    }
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
