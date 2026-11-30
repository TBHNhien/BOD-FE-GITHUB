"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  BrainCircuit,
  FolderKanban,
  Globe,
  Handshake,
  Layers,
  LayoutDashboard,
  LogOut,
  Moon,
  MoreVertical,
  Package,
  PanelLeftClose,
  ScrollText,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import {
  APP_NAVIGATION,
  isNavItemActive,
  resolveNavHref,
  type NavigationItem,
} from "@/app/_config/navigation";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, handleApiResponse } from "@/shared/api/handle-api";
import { prepareForLogout } from "@/shared/api/http-client";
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
  layers: Layers,
  shield: ShieldCheck,
  users: Users,
  bot: BrainCircuit,
  handshake: Handshake,
  scroll: ScrollText,
  settings: Settings,
};

const NAV_CHILD_ICON_MAP: Record<string, typeof TrendingUp> = {
  executive: LayoutDashboard,
  strategy: Target,
  operations: Wallet,
  hr: Users,
  general: Layers,
  risk: ShieldAlert,
};

const NAV_IDLE_ICON_TONE: Record<NavigationItem["iconName"], string> = {
  chart:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  folder:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  box: "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  layers:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  shield:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  users:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  bot: "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  handshake:
    "bg-[#fff9eb] text-[#efbe61] group-hover:bg-card group-hover:text-[#e9a727] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ffd17e]",
  scroll:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  settings:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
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
  onToggleSidebar?: () => void;
  onHideSidebar?: () => void;
}

export const AppSidebarContent = ({
  collapsed = false,
  onNavigate,
  onToggleSidebar,
  onHideSidebar,
}: AppSidebarContentProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const tAuth = useTranslations("auth");

  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const { can, canAny } = usePermissions();

  const visibleItems = APP_NAVIGATION.filter((item) => !item.hidden && canAny(item.policies));

  const handleSwitchLocale = async (nextLocale: "vi" | "en") => {
    if (nextLocale === locale) return;
    const res = await callApi(ApiRouters.LOCALE.SET, { locale: nextLocale }, "post");
    if (handleApiResponse(res)) {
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
    return user?.roleName || tNav("userRole");
  };

  const roleLabel = resolveRoleLabel();
  const displayInitials = user?.initials ?? "MB";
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
            className="focus-visible:ring-ring/50 mx-auto flex w-fit flex-col items-center rounded-xl py-1 outline-none focus-visible:ring-2"
          >
            <BrandMark width={168} />
          </Link>
        )}

        <nav
          aria-label={tNav("sectionOperations")}
          className={cn(!collapsed && "w-full [contain:inline-size]")}
        >
          <div className="space-y-2 py-0.5">
            {visibleItems.map((item) => {
              const Icon = NAV_ICON_MAP[item.iconName];
              const href = resolveNavHref(item, can);
              const active = isNavItemActive(item, pathname);
              const itemLabel = tNav(item.labelKey);

              return (
                <div key={item.key} className="space-y-1.5">
                  <MaybeTooltip enabled={collapsed} label={itemLabel}>
                    <Link
                      href={href}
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

                  {!collapsed && active && Boolean(item.children) && (
                    <ul className="ml-4 space-y-1.5">
                      {item.children!.map((child) => {
                        const childActive = pathname === child.href;
                        const ChildIcon = NAV_CHILD_ICON_MAP[child.key] ?? Layers;
                        return (
                          <li key={child.key}>
                            <Link
                              href={child.href}
                              onClick={onNavigate}
                              aria-current={childActive ? "page" : undefined}
                              className={cn(
                                "focus-visible:ring-ring/50 group flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-xs leading-snug font-semibold transition duration-200 outline-none focus-visible:ring-2 active:scale-[0.985]",
                                childActive
                                  ? "border-[#ffd8c7] bg-[#fff5f0] text-[#f53d00] dark:border-[#5c2c1d] dark:bg-[#2b1a14] dark:text-[#ff7849]"
                                  : "border-border/85 bg-background/55 text-[#526259] hover:border-[#ffd8c7] hover:bg-[#fff7f3] hover:text-[#f53d00] dark:bg-white/[0.03] dark:text-[#b4c6bc] dark:hover:border-[#5c2c1d] dark:hover:bg-[#2b1a14]/70 dark:hover:text-[#ff7849]",
                              )}
                            >
                              <span
                                className={cn(
                                  "flex size-6 shrink-0 items-center justify-center rounded-full transition duration-200",
                                  childActive
                                    ? "bg-[#ffe8de] text-[#f53d00] dark:bg-[#3d231a] dark:text-[#ff7849]"
                                    : "group-hover:bg-card bg-[#fff4ed] text-[#f19768] group-hover:text-[#f53d00] dark:bg-white/5 dark:text-[#ff9b73]",
                                )}
                              >
                                <ChildIcon className="size-3.5" />
                              </span>
                              <span>{tNav(child.labelKey)}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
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

            {onToggleSidebar && <SidebarToggleButton collapsed onToggle={onToggleSidebar} />}

            {onHideSidebar && (
              <MaybeTooltip enabled label={tNav("hideSidebar")}>
                <button
                  type="button"
                  onClick={onHideSidebar}
                  aria-label={tNav("hideSidebar")}
                  className="border-border bg-muted/80 text-muted-foreground hover:border-primary/30 hover:text-primary flex size-9 cursor-pointer items-center justify-center rounded-full border transition-colors"
                >
                  <PanelLeftClose className="size-4" />
                </button>
              </MaybeTooltip>
            )}
          </>
        ) : (
          <div className="border-sidebar-border border-t pt-3">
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
              {onToggleSidebar && (
                <div className="ml-auto">
                  <SidebarToggleButton collapsed={false} onToggle={onToggleSidebar} />
                </div>
              )}
            </div>
          </div>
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
                <Button variant="ghost" size="icon" aria-label="Account menu">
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
  const hideSidebar = useSidebarStore((s) => s.hideSidebar);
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
              collapsed ? "w-18" : "w-68",
            )}
          >
            <div className="h-full overflow-hidden rounded-2xl">
              <AppSidebarContent
                collapsed={collapsed}
                onNavigate={() => setPeeking(false)}
                onToggleSidebar={() => {
                  showSidebar();
                  if (collapsed) setCollapsed(false);
                }}
              />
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
        collapsed ? "w-18" : "w-68",
      )}
    >
      <div className="sticky top-0 h-dvh">
        <AppSidebarContent
          collapsed={collapsed}
          onToggleSidebar={toggleCollapsed}
          onHideSidebar={hideSidebar}
        />
      </div>
    </aside>
  );
};
