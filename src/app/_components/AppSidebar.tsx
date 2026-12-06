"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  FilePenLine,
  FileText,
  FolderKanban,
  Handshake,
  Landmark,
  Layers,
  Network,
  Package,
  ScrollText,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  APP_NAVIGATION,
  isNavChildActive,
  isNavChildVisible,
  isNavItemActive,
  resolveNavChildHref,
  resolveNavHref,
  type NavigationItem,
} from "@/app/_config/navigation";
import { usePermissions } from "@/shared/auth/use-permissions";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { useSidebarStore } from "@/shared/stores/use-sidebar-store";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { cn } from "@/shared/utils/cn";
import { SidebarBrandFooter } from "./SidebarBrandFooter";

const NAV_ICON_MAP: Record<NavigationItem["iconName"], typeof TrendingUp> = {
  landmark: Landmark,
  chart: TrendingUp,
  folder: FolderKanban,
  box: Package,
  layers: Layers,
  building: Building2,
  file: FileText,
  shield: ShieldCheck,
  users: Users,
  bot: BrainCircuit,
  handshake: Handshake,
  scroll: ScrollText,
  settings: Settings,
};

const NAV_CHILD_ICON_MAP: Record<string, typeof TrendingUp> = {
  ...OVERVIEW_ICONS,
  projectOverview: TrendingUp,
  projectDetail: FileText,
  saasOverview: TrendingUp,
  saasDetail: Package,
  govDxOverview: TrendingUp,
  govDxDetail: FileText,
  documentsOverview: FileText,
  documentsAi: Sparkles,
  org: Network,
  workflow: Workflow,
  access: Users,
  catalog: Layers,
  dataEntry: FilePenLine,
  audit: ScrollText,
  guide: BookOpen,
  crmOverview: TrendingUp,
  crmDetail: Building2,
  crmLeads: Users,
  crmOpportunities: BriefcaseBusiness,
  crmCustomers: Building2,
  crmPartners: Handshake,
};

const NAV_IDLE_ICON_TONE: Record<NavigationItem["iconName"], string> = {
  landmark:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  chart:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  folder:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  box: "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  layers:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  building:
    "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
  file: "bg-[#fff4ed] text-[#f19768] group-hover:bg-card group-hover:text-[#f53d00] group-hover:shadow-2xs dark:bg-white/5 dark:text-[#ff9b73]",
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
}

export const AppSidebarContent = ({ collapsed = false, onNavigate }: AppSidebarContentProps) => {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const { can, canAny } = usePermissions();
  // Menu cha thu gọn thủ công; chỉ có hiệu lực trên đúng trang đang đứng, đổi trang thì mở lại.
  const [collapsedState, setCollapsedState] = useState<{ pathname: string; keys: string[] }>({
    pathname,
    keys: [],
  });
  const collapsedKeys = collapsedState.pathname === pathname ? collapsedState.keys : [];

  const visibleItems = APP_NAVIGATION.filter((item) => !item.hidden && canAny(item.policies));

  return (
    <div
      className={cn(
        "bg-sidebar flex h-full flex-col justify-between py-5",
        collapsed ? "items-center px-2.5" : "px-3",
      )}
    >
      <div className={cn("space-y-6", collapsed && "flex flex-col items-center")}>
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
              const hasChildren = Boolean(item.children);
              const expanded =
                !collapsed && active && hasChildren && !collapsedKeys.includes(item.key);

              return (
                <div key={item.key} className="space-y-1.5">
                  <MaybeTooltip enabled={collapsed} label={itemLabel}>
                    <Link
                      href={href}
                      onClick={(event) => {
                        // Menu cha đang active: bấm lần nữa chỉ thu gọn / mở lại menu con, không chuyển trang.
                        if (!collapsed && active && hasChildren) {
                          event.preventDefault();
                          setCollapsedState({
                            pathname,
                            keys: expanded
                              ? [...collapsedKeys, item.key]
                              : collapsedKeys.filter((key) => key !== item.key),
                          });
                          return;
                        }
                        onNavigate?.();
                      }}
                      aria-expanded={!collapsed && hasChildren ? expanded : undefined}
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

                  {expanded && (
                    <ul className="ml-4 space-y-1.5">
                      {item
                        .children!.filter((child) => isNavChildVisible(child, can))
                        .map((child) => {
                          const childActive = isNavChildActive(child, pathname);
                          const ChildIcon = NAV_CHILD_ICON_MAP[child.key] ?? Layers;
                          return (
                            <li key={child.key}>
                              <Link
                                href={resolveNavChildHref(child, can)}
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

      <div className={cn(collapsed ? "flex flex-col items-center" : "-mx-3 -mb-5")}>
        <SidebarBrandFooter collapsed={collapsed} />
      </div>
    </div>
  );
};

export const AppSidebar = () => {
  const collapsed = useSidebarStore((s) => s.collapsed);
  const hidden = useSidebarStore((s) => s.hidden);
  const peeking = useSidebarStore((s) => s.peeking);
  const toggleCollapsed = useSidebarStore((s) => s.toggleCollapsed);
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
              "border-sidebar-border bg-sidebar fixed top-[4.5rem] bottom-2 left-2 z-50 hidden overflow-visible rounded-2xl border shadow-xl lg:block",
              collapsed ? "w-18" : "w-68",
            )}
          >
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
        collapsed ? "w-18" : "w-68",
      )}
    >
      <div className="sticky top-16 h-[calc(100dvh-4rem)]">
        <AppSidebarContent collapsed={collapsed} />
      </div>
    </aside>
  );
};
