"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  Bot,
  FolderKanban,
  Globe,
  Handshake,
  LogOut,
  MoreVertical,
  Package,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { APP_NAVIGATION, type NavigationItem } from "@/app/_config/navigation";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, handleApiResponse } from "@/shared/api/handle-api";
import type { AuthUser, DemoRoleKey } from "@/shared/auth/auth.types";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { usePermissions } from "@/shared/auth/use-permissions";
import { toast } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { cn } from "@/shared/utils/cn";

const NAV_ICON_MAP: Record<NavigationItem["iconName"], typeof TrendingUp> = {
  chart: TrendingUp,
  folder: FolderKanban,
  box: Package,
  bot: Bot,
  handshake: Handshake,
};

interface AppSidebarContentProps {
  onNavigate?: () => void;
}

export const AppSidebarContent = ({ onNavigate }: AppSidebarContentProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLocale();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const tAuth = useTranslations("auth");

  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const { canAny } = usePermissions();

  const visibleItems = APP_NAVIGATION.filter((item) => canAny(item.policies));

  const isRouteActive = (href: string): boolean => {
    if (href === PATHS.HOME) return pathname === PATHS.HOME;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSwitchLocale = async (nextLocale: "vi" | "en") => {
    if (nextLocale === locale) return;
    const res = await callApi(ApiRouters.LOCALE.SET, { locale: nextLocale }, "post");
    if (handleApiResponse(res)) {
      router.refresh();
    }
  };

  const handleSwitchRole = async (roleKey: DemoRoleKey) => {
    if (user?.roleKey === roleKey) return;
    const res = await callApi<AuthUser>(ApiRouters.AUTH.SWITCH_ROLE, { roleKey }, "post");
    if (handleApiResponse(res) && res.data) {
      setUser(res.data);
      await queryClient.invalidateQueries();
      router.refresh();
    }
  };

  const handleLogout = async () => {
    await callApi(ApiRouters.AUTH.LOGOUT, undefined, "post");
    clearAuth();
    queryClient.clear();
    toast.success(tAuth("logoutSuccess"));
    router.push(PATHS.AUTH.LOGIN);
    router.refresh();
  };

  const roleLabel = user?.roleKey === "viewer" ? tNav("viewerRole") : tNav("userRole");

  return (
    <div className="bg-sidebar flex h-full flex-col justify-between px-4 py-5">
      <div className="space-y-7">
        <Link href={PATHS.HOME} onClick={onNavigate} className="block px-2 focus:outline-none">
          <div className="text-brand text-[26px] leading-none font-extrabold tracking-tight">
            Mebisoft
          </div>
          <p className="text-muted-foreground mt-1.5 text-[10.5px] font-medium tracking-wide">
            {tCommon("brandSubtitle")}
          </p>
        </Link>

        <nav className="space-y-1">
          {visibleItems.map((item) => {
            const Icon = NAV_ICON_MAP[item.iconName];
            const active = isRouteActive(item.href);

            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand-soft text-brand font-semibold"
                    : "text-sidebar-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                <Icon
                  className={cn(
                    "size-4.5 shrink-0",
                    active ? "text-brand" : "text-muted-foreground",
                  )}
                />
                <span>{tNav(item.labelKey)}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/40">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span>{tNav("systemStable")}</span>
          </div>
          <div className="mt-1.5 text-2xl font-extrabold tracking-tight text-emerald-700 dark:text-emerald-300">
            99,98%
          </div>
          <p className="mt-0.5 text-[11px] text-emerald-700/75 dark:text-emerald-400/80">
            {tNav("uptimeWindow")}
          </p>
        </div>

        <div className="border-sidebar-border flex items-center justify-between gap-2.5 border-t pt-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="bg-primary text-primary-foreground flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold">
              {user?.initials ?? "TT"}
            </div>
            <div className="min-w-0">
              <p className="text-foreground truncate text-xs font-semibold">
                {user?.fullName ?? "Trương Ngọc Thịnh"}
              </p>
              <p className="text-muted-foreground truncate text-[11px]">{roleLabel}</p>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm" aria-label="Account menu">
                <MoreVertical className="text-muted-foreground size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top" className="w-60">
              <DropdownMenuLabel className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <ShieldCheck className="text-primary size-3.5" />
                {tCommon("switchRoleDemo")}
              </DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => void handleSwitchRole("bod")}
                className={cn(
                  "cursor-pointer text-xs",
                  user?.roleKey === "bod" && "text-primary font-semibold",
                )}
              >
                {tCommon("roleBod")}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => void handleSwitchRole("viewer")}
                className={cn(
                  "cursor-pointer text-xs",
                  user?.roleKey === "viewer" && "text-primary font-semibold",
                )}
              >
                {tCommon("roleViewer")}
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuLabel className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <Globe className="size-3.5" />
                {tCommon("language")}
              </DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => void handleSwitchLocale("vi")}
                className={cn(
                  "cursor-pointer text-xs",
                  locale === "vi" && "text-primary font-semibold",
                )}
              >
                🇻🇳 {tCommon("vi")}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => void handleSwitchLocale("en")}
                className={cn(
                  "cursor-pointer text-xs",
                  locale === "en" && "text-primary font-semibold",
                )}
              >
                🇺🇸 {tCommon("en")}
              </DropdownMenuItem>

              <DropdownMenuSeparator />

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
    </div>
  );
};

export const AppSidebar = () => (
  <aside className="border-sidebar-border bg-sidebar hidden w-60 shrink-0 border-r lg:block">
    <div className="sticky top-0 h-dvh">
      <AppSidebarContent />
    </div>
  </aside>
);
