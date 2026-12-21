"use client";

import { SHOW_NOTIFICATION_BELL } from "@/shared/config/ui-flags";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Globe, LogOut, Menu } from "lucide-react";
// Tạm ẩn (có thể bật lại): import { CircleHelp, QrCode, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, handleApiResponse } from "@/shared/api/handle-api";
import { prepareForLogout } from "@/shared/api/http-client";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import {
  BrandMark,
  NotificationBell,
  Skeleton,
  ThemeToggle,
  toast,
  TruncatedText,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useSidebarStore } from "@/shared/stores/use-sidebar-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

/**
 * Thanh header desktop (theo ảnh sếp): ô tìm kiếm bên trái; bên phải gom chuông thông báo, ngôn ngữ,
 * sáng/tối và menu người dùng (trước đây nằm ở chân sidebar). Mobile dùng `MobileTopbar`.
 * shortcut: ô tìm kiếm mới là giao diện, chưa có API tìm kiếm toàn cục — nối khi BE có endpoint.
 */
export const AppTopbar = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLocale();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const tAuth = useTranslations("auth");

  const hidden = useSidebarStore((s) => s.hidden);
  const collapsed = useSidebarStore((s) => s.collapsed);
  const showSidebar = useSidebarStore((s) => s.showSidebar);
  const hideSidebar = useSidebarStore((s) => s.hideSidebar);
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const handleSwitchLocale = async () => {
    const nextLocale = locale === "vi" ? "en" : "vi";
    const res = await callApi(ApiRouters.LOCALE.SET, { locale: nextLocale }, "post");
    if (handleApiResponse(res, { showSuccess: false })) router.refresh();
  };

  const handleLogout = async () => {
    await prepareForLogout();
    let serverRevoked = true;
    let logoutMessage = "";

    try {
      const res = await callApi<{ serverRevoked?: boolean }>(
        ApiRouters.AUTH.LOGOUT,
        undefined,
        "post",
      );
      logoutMessage = res.message;
      if (!res.result || res.data?.serverRevoked === false) serverRevoked = false;
    } catch {
      serverRevoked = false;
    }

    clearAuth();
    queryClient.clear();

    if (serverRevoked) {
      toast.success(tAuth("logoutSuccess"));
    } else {
      toast.warning(logoutMessage || tAuth("logoutUnconfirmed"));
    }

    router.replace(PATHS.AUTH.LOGIN);
    router.refresh();
  };

  const roleLabel = user?.roleName || tNav("userRole");
  const initials = user?.initials ?? "MB";

  return (
    <div className="border-border bg-card/95 sticky top-0 z-40 hidden h-16 items-center gap-4 border-b px-5 backdrop-blur-md lg:flex">
      {/* Cụm trái rộng đúng bằng cột sidebar (+ lề nội dung) để ô tìm kiếm bắt đầu thẳng hàng với vùng nội dung. */}
      <div
        className="flex shrink-0 items-center gap-3"
        style={{
          width: hidden ? "11.5rem" : collapsed ? "5rem" : "17.5rem",
          transition: "width 500ms var(--ease-macos)",
        }}
      >
        <button
          type="button"
          onClick={hidden ? showSidebar : hideSidebar}
          aria-label={hidden ? tNav("showSidebar") : tNav("hideSidebar")}
          title={hidden ? tNav("showSidebar") : tNav("hideSidebar")}
          className="text-primary hover:bg-brand-soft focus-visible:ring-ring/50 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2"
        >
          <Menu className="size-5" />
        </button>
        <Link
          href={PATHS.HOME}
          className="focus-visible:ring-ring/50 shrink-0 rounded-lg outline-none focus-visible:ring-2"
        >
          <BrandMark width={collapsed && !hidden ? 96 : 132} />
        </Link>
      </div>

      {/* Tạm ẩn ô tìm kiếm toàn cục — bỏ comment để bật lại (nhớ bật lại import Search ở trên).
      <label className="border-border bg-background/60 focus-within:border-primary/50 flex h-10 w-full max-w-xl items-center gap-2.5 rounded-full border px-4 text-sm transition-colors">
        <Search aria-hidden className="text-muted-foreground size-4 shrink-0" />
        <input
          type="search"
          placeholder={tCommon("searchPlaceholder")}
          aria-label={tCommon("searchPlaceholder")}
          className="text-foreground placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent outline-none"
        />
      </label>
      */}

      <div className="ml-auto flex shrink-0 items-center gap-3">
        {SHOW_NOTIFICATION_BELL && <NotificationBell />}
        {/* Tạm ẩn nút Trợ giúp & QR — bỏ comment để bật lại (nhớ bật lại import CircleHelp, QrCode ở trên).
        {[
          { icon: CircleHelp, label: tCommon("help"), message: tCommon("helpSoon") },
          { icon: QrCode, label: tCommon("qrCode"), message: tCommon("qrSoon") },
        ].map(({ icon: Icon, label, message }) => (
          <button
            key={label}
            type="button"
            onClick={() => toast.info(message)}
            title={label}
            aria-label={label}
            className="border-border bg-card text-foreground hover:border-primary/35 hover:text-primary focus-visible:ring-ring/50 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border shadow-2xs transition-all duration-150 outline-none focus-visible:ring-2 active:scale-95"
          >
            <Icon className="size-4" />
          </button>
        ))}
        */}
        <button
          type="button"
          onClick={() => void handleSwitchLocale()}
          title={tCommon("language")}
          aria-label={tCommon("language")}
          className="border-border bg-muted/80 text-foreground hover:border-primary/30 hover:text-primary inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-colors"
        >
          <Globe className="size-3.5" />
          <span className="font-mono uppercase">{locale}</span>
        </button>
        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Account menu"
              className="focus-visible:ring-ring/50 hover:bg-muted/60 flex cursor-pointer items-center gap-2.5 rounded-full py-1 pr-2 pl-1 text-left outline-none focus-visible:ring-2"
            >
              {user?.avatarUrl ? (
                <Image
                  src={user.avatarUrl}
                  alt={user.fullName}
                  width={40}
                  height={40}
                  unoptimized
                  className="size-10 shrink-0 rounded-full object-cover shadow-2xs"
                />
              ) : (
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#199e68] to-[#0a754a] text-xs font-bold text-white shadow-2xs">
                  {initials}
                </span>
              )}
              <span className="hidden max-w-44 min-w-0 leading-tight xl:block">
                {user ? (
                  <>
                    <TruncatedText
                      lines={1}
                      text={user.fullName}
                      className="text-foreground text-sm font-semibold"
                    />
                    <TruncatedText
                      lines={1}
                      text={roleLabel}
                      className="text-muted-foreground text-xs"
                    />
                  </>
                ) : (
                  <span className="block space-y-1.5 py-0.5">
                    <Skeleton className="h-3.5 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </span>
                )}
              </span>
              <ChevronDown className="text-muted-foreground size-4 shrink-0" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            {user && (
              <>
                <div className="px-2 py-1.5">
                  <TruncatedText
                    lines={1}
                    text={user.fullName}
                    className="text-foreground text-xs font-semibold"
                  />
                  {user.email && (
                    <TruncatedText
                      lines={1}
                      text={user.email}
                      className="text-muted-foreground text-xs"
                    />
                  )}
                </div>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem
              variant="destructive"
              onClick={() => void handleLogout()}
              className="cursor-pointer gap-2 text-xs"
            >
              <LogOut className="size-3.5" />
              {tCommon("logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
