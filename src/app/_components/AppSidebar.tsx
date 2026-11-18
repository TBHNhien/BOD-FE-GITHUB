"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  BrainCircuit,
  Check,
  FolderKanban,
  Globe,
  Handshake,
  LogOut,
  Moon,
  MoreVertical,
  Package,
  ShieldCheck,
  Sun,
  TrendingUp,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { APP_NAVIGATION, type NavigationItem } from "@/app/_config/navigation";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, handleApiResponse } from "@/shared/api/handle-api";
import { prepareForLogout } from "@/shared/api/http-client";
import type { AuthUser, DemoRoleKey } from "@/shared/auth/auth.types";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { usePermissions } from "@/shared/auth/use-permissions";
import { BrandMark, Skeleton, ThemeToggle, toast, TruncatedText } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useSidebarStore } from "@/shared/stores/use-sidebar-store";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { cn } from "@/shared/utils/cn";
import { SidebarToggleButton } from "./SidebarToggleButton";

const NAV_ICON_MAP: Record<NavigationItem["iconName"], typeof TrendingUp> = {
  chart: TrendingUp,
  folder: FolderKanban,
  box: Package,
  bot: BrainCircuit,
  handshake: Handshake,
};

const NAV_IDLE_ICON_TONE: Record<NavigationItem["iconName"], string> = {
  chart:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  folder:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  box: "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  bot: "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  handshake:
    "bg-[#fff9eb] text-[#efbe61] group-hover:bg-card group-hover:text-[#e9a727] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ffd17e]",
};

const isTypingTarget = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

const MaybeTooltip = ({
  enabled,
  label,
  children,
}: {
  enabled: boolean;
  label: string;
  children: ReactNode;
}) => {
  if (!enabled) return <>{children}</>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
};

interface AppSidebarContentProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export const AppSidebarContent = ({ collapsed = false, onNavigate }: AppSidebarContentProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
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
      if (!res.result || res.data?.serverRevoked === false) {
        serverRevoked = false;
      }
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

  const resolveRoleLabel = (): string => {
    if (user?.roleName) return user.roleName;
    if (user?.roleKey === "viewer") return tNav("viewerRole");
    return tNav("userRole");
  };

  const roleLabel = resolveRoleLabel();
  const displayInitials = user?.initials ?? "MB";
  const isMockSession = user?.authSource === "mock";
  const isDark = resolvedTheme === "dark";

  return (
    <div
      className={cn(
        "bg-sidebar flex h-full flex-col justify-between py-5",
        collapsed ? "items-center px-2.5" : "px-4",
      )}
    >
      <div className={cn("space-y-6", collapsed && "flex flex-col items-center")}>
        {collapsed ? (
          <MaybeTooltip enabled label={`Mebisoft — ${tCommon("brandSubtitle")}`}>
            <Link
              href={PATHS.HOME}
              onClick={onNavigate}
              aria-label="Mebisoft"
              className="focus-visible:ring-ring/50 inline-flex rounded-xl p-0.5 transition-transform outline-none hover:-translate-y-0.5 focus-visible:ring-2"
            >
              <Image
                src="/mebisoft-icon.svg"
                alt="Mebisoft"
                width={40}
                height={40}
                priority
                className="size-10 select-none"
              />
            </Link>
          </MaybeTooltip>
        ) : (
          <Link
            href={PATHS.HOME}
            onClick={onNavigate}
            className="focus-visible:ring-ring/50 flex w-fit flex-col items-center rounded-xl py-1 outline-none focus-visible:ring-2"
          >
            <BrandMark width={148} height={38} />
            <p className="text-muted-foreground mt-1.5 text-xs font-medium tracking-[-0.02em] whitespace-nowrap">
              {tCommon("brandSubtitle")}
            </p>
          </Link>
        )}

        <nav
          aria-label={tNav("sectionOperations")}
          className={cn(!collapsed && "w-full [contain:inline-size]")}
        >
          <div className="space-y-2 py-0.5">
            {visibleItems.map((item) => {
              const Icon = NAV_ICON_MAP[item.iconName];
              const active = isRouteActive(item.href);
              const itemLabel = tNav(item.labelKey);

              return (
                <MaybeTooltip key={item.key} enabled={collapsed} label={itemLabel}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-label={collapsed ? itemLabel : undefined}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "focus-visible:ring-ring/50 group relative flex items-center rounded-full border text-sm font-semibold transition duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 active:translate-y-0 active:scale-[0.985]",
                      collapsed
                        ? "mx-auto size-10 justify-center p-0"
                        : "gap-2.5 py-1.5 pr-3.5 pl-1.5",
                      active
                        ? "-translate-y-px border-[#ffd8c7] bg-[#fff5f0] text-[#f53d00] shadow-[0_3px_10px_-2px_rgba(245,61,0,0.14),0_1px_2px_rgba(23,37,30,0.04)] dark:border-[#5c2c1d] dark:bg-[#2b1a14] dark:text-[#ff7849]"
                        : "border-border/85 bg-background/55 text-[#526259] shadow-[0_1px_2px_rgba(23,37,30,0.03)] hover:-translate-y-px hover:border-[#ffd8c7] hover:bg-[#fff7f3] hover:text-[#f53d00] dark:bg-white/[0.03] dark:text-[#b4c6bc] dark:hover:border-[#5c2c1d] dark:hover:bg-[#2b1a14]/70 dark:hover:text-[#ff7849]",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full transition duration-200",
                        active
                          ? "bg-[#ffe8de] text-[#f53d00] ring-1 ring-[#ffd2be]/80 ring-inset dark:bg-[#3d231a] dark:text-[#ff7849] dark:ring-white/10"
                          : NAV_IDLE_ICON_TONE[item.iconName],
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    {!collapsed && <span className="leading-snug">{itemLabel}</span>}
                  </Link>
                </MaybeTooltip>
              );
            })}
          </div>
        </nav>
      </div>

      <div
        className={cn(
          "space-y-3.5",
          collapsed ? "flex flex-col items-center" : "w-full [contain:inline-size]",
        )}
      >
        {collapsed ? (
          <>
            <MaybeTooltip enabled label={`99,98% • ${tNav("systemStable")}`}>
              <div className="border-sidebar-border bg-background/60 flex size-9 items-center justify-center rounded-full border">
                <span className="bg-success size-2.5 rounded-full ring-3 ring-emerald-500/20" />
              </div>
            </MaybeTooltip>

            <MaybeTooltip enabled label={tCommon("language")}>
              <button
                type="button"
                onClick={() => void handleSwitchLocale(locale === "vi" ? "en" : "vi")}
                aria-label={tCommon("language")}
                className="border-border bg-muted/80 text-foreground hover:border-primary/30 hover:text-primary flex size-9 cursor-pointer items-center justify-center rounded-full border font-mono text-xs font-bold uppercase transition-colors"
              >
                {locale}
              </button>
            </MaybeTooltip>

            <MaybeTooltip enabled label={isDark ? tCommon("lightMode") : tCommon("darkMode")}>
              <button
                type="button"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                aria-label={isDark ? tCommon("lightMode") : tCommon("darkMode")}
                className="border-border bg-muted/80 text-foreground hover:border-primary/30 hover:text-primary flex size-9 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                {isDark ? (
                  <Moon className="size-4 text-amber-300" />
                ) : (
                  <Sun className="text-primary size-4" />
                )}
              </button>
            </MaybeTooltip>
          </>
        ) : (
          <>
            <div className="border-primary/20 rounded-2xl border bg-linear-to-br from-[#f6fcf9] to-[#ebf7f0] p-3.5 dark:from-emerald-950/35 dark:to-emerald-950/15">
              <div className="text-primary flex items-center gap-2 text-xs font-semibold">
                <span className="bg-success size-2 rounded-full ring-3 ring-emerald-500/20" />
                <span>{tNav("systemStable")}</span>
              </div>
              <div className="text-primary mt-1 text-xl font-bold tracking-tight tabular-nums">
                99,98%
              </div>
              <p className="text-muted-foreground mt-0.5 text-xs">{tNav("uptimeWindow")}</p>
            </div>

            <div className="border-sidebar-border flex items-center justify-between border-t pt-3">
              <span className="text-muted-foreground text-xs font-medium">{tCommon("theme")}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleSwitchLocale(locale === "vi" ? "en" : "vi")}
                  title={tCommon("language")}
                  aria-label={tCommon("language")}
                  className="border-border bg-muted/80 text-foreground hover:border-primary/30 hover:text-primary inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-colors"
                >
                  <Globe className="size-3.5" />
                  <span className="font-mono uppercase">{locale}</span>
                </button>
                <ThemeToggle />
              </div>
            </div>
          </>
        )}

        <div
          className={cn(
            "border-sidebar-border flex items-center border-t pt-3",
            collapsed ? "justify-center" : "justify-between gap-2.5",
          )}
        >
          {!collapsed && (
            <div className="flex min-w-0 items-center gap-2.5">
              {user?.avatarUrl ? (
                <Image
                  src={user.avatarUrl}
                  alt={user.fullName}
                  width={36}
                  height={36}
                  unoptimized
                  className="size-9 shrink-0 rounded-full object-cover shadow-2xs"
                />
              ) : (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#199e68] to-[#0a754a] text-xs font-bold text-white shadow-2xs">
                  {displayInitials}
                </div>
              )}
              <div className="min-w-0">
                {user ? (
                  <>
                    <TruncatedText
                      lines={1}
                      text={user.fullName}
                      className="text-foreground text-xs font-semibold"
                    />
                    <TruncatedText
                      lines={1}
                      text={roleLabel}
                      className="text-muted-foreground text-xs"
                    />
                  </>
                ) : (
                  <div className="space-y-1.5 py-0.5">
                    <Skeleton className="h-3.5 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                )}
              </div>
            </div>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              {collapsed ? (
                <button
                  type="button"
                  aria-label="Account menu"
                  className="focus-visible:ring-ring/50 flex size-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-linear-to-br from-[#199e68] to-[#0a754a] text-xs font-bold text-white shadow-2xs transition-transform outline-none hover:scale-105 focus-visible:ring-2"
                >
                  {user?.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt={user.fullName}
                      width={36}
                      height={36}
                      unoptimized
                      className="size-9 rounded-full object-cover"
                    />
                  ) : (
                    displayInitials
                  )}
                </button>
              ) : (
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className="rounded-full"
                  aria-label="Account menu"
                >
                  <MoreVertical className="text-muted-foreground size-4" />
                </Button>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side={collapsed ? "right" : "top"} className="w-60">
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

              {isMockSession && (
                <>
                  <DropdownMenuLabel className="text-muted-foreground flex items-center gap-1.5 text-xs">
                    <ShieldCheck className="text-primary size-3.5" />
                    {tCommon("switchRoleDemo")}
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => void handleSwitchRole("bod")}
                    className={cn(
                      "cursor-pointer justify-between text-xs",
                      user?.roleKey === "bod" && "text-primary font-semibold",
                    )}
                  >
                    <span>{tCommon("roleBod")}</span>
                    {user?.roleKey === "bod" && <Check className="text-primary size-3.5" />}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => void handleSwitchRole("viewer")}
                    className={cn(
                      "cursor-pointer justify-between text-xs",
                      user?.roleKey === "viewer" && "text-primary font-semibold",
                    )}
                  >
                    <span>{tCommon("roleViewer")}</span>
                    {user?.roleKey === "viewer" && <Check className="text-primary size-3.5" />}
                  </DropdownMenuItem>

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
    </div>
  );
};

export const AppSidebar = () => {
  const collapsed = useSidebarStore((s) => s.collapsed);
  const hidden = useSidebarStore((s) => s.hidden);
  const peeking = useSidebarStore((s) => s.peeking);
  const toggleCollapsed = useSidebarStore((s) => s.toggleCollapsed);
  const showSidebar = useSidebarStore((s) => s.showSidebar);
  const setCollapsed = useSidebarStore((s) => s.setCollapsed);
  const setPeeking = useSidebarStore((s) => s.setPeeking);

  const closeTimerRef = useRef<number>(0);

  const beginPeek = useCallback(() => {
    window.clearTimeout(closeTimerRef.current);
    setPeeking(true);
  }, [setPeeking]);

  const endPeek = useCallback(() => {
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setPeeking(false), 160);
  }, [setPeeking]);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "b") return;
      if (e.shiftKey || e.altKey || e.repeat || e.isComposing || e.defaultPrevented) return;
      if (isTypingTarget(e.target)) return;
      e.preventDefault();
      toggleCollapsed();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleCollapsed]);

  if (hidden) {
    return (
      <>
        <div
          className="fixed inset-y-0 left-0 z-40 hidden w-3 lg:block"
          onMouseEnter={beginPeek}
          onMouseLeave={endPeek}
        />
        {peeking && (
          <aside
            onMouseEnter={beginPeek}
            onMouseLeave={endPeek}
            className={cn(
              "border-sidebar-border bg-sidebar fixed top-2 bottom-2 left-2 z-50 hidden overflow-visible rounded-2xl border shadow-xl lg:block",
              collapsed ? "w-18" : "w-fit",
            )}
          >
            <SidebarToggleButton
              collapsed={collapsed}
              onToggle={() => {
                showSidebar();
                if (collapsed) setCollapsed(false);
              }}
            />
            <div className="h-full overflow-hidden rounded-2xl">
              <AppSidebarContent collapsed={collapsed} onNavigate={() => setPeeking(false)} />
            </div>
          </aside>
        )}
      </>
    );
  }

  return (
    <aside
      className={cn(
        "border-sidebar-border bg-sidebar relative hidden shrink-0 border-r lg:block",
        collapsed ? "w-18" : "w-fit",
      )}
    >
      <div className="sticky top-0 h-dvh">
        <SidebarToggleButton collapsed={collapsed} onToggle={toggleCollapsed} />
        <AppSidebarContent collapsed={collapsed} />
      </div>
    </aside>
  );
};
