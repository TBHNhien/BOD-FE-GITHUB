import { cookies } from "next/headers";
import { getLocale } from "next-intl/server";
import { Fragment, type ReactNode } from "react";
import { AiAssistantFab } from "@/app/_components/AiAssistantFab";
import { AppSidebar } from "@/app/_components/AppSidebar";
import { AppTopbar } from "@/app/_components/AppTopbar";
import { AuthSyncWatcher } from "@/app/_components/AuthSyncWatcher";
import { MobileTopbar } from "@/app/_components/MobileTopbar";
import { fetchBackendMe, resolveAuthLocale } from "@/app/api/auth/_backend-auth";
import { SESSION_COOKIE_NAME, type AuthUser } from "@/shared/auth/auth.types";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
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
    <div className="bg-background flex min-h-dvh flex-col">
      <AuthSyncWatcher initialUser={initialUser} />
      <MobileTopbar />
      <AppTopbar />
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <AppSidebar />
        <main className="mx-auto w-full max-w-[1920px] min-w-0 flex-1 p-4 max-lg:pb-20">
          {/* Đổi ngôn ngữ thì dựng lại nội dung trang để mọi con số được định dạng lại. */}
          <Fragment key={locale}>{children}</Fragment>
        </main>
      </div>
      <AiAssistantFab />
    </div>
  );
}
