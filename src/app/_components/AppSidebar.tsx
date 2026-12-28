"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BrainCircuit,
  Building2,
  FileText,
  FolderKanban,
  Handshake,
  Landmark,
  Layers,
  Package,
  ScrollText,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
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
import { CollapsibleContent } from "@/shared/components";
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

type NavChildItem = NonNullable<NavigationItem["children"]>[number];

interface SidebarSubmenuListProps {
  items: readonly NavChildItem[];
  pathname: string;
  expanded: boolean;
  can: ReturnType<typeof usePermissions>["can"];
  onNavigate?: () => void;
}

/** Menu con dạng cây với chấm cam phát sáng trượt mượt dọc theo đường nối khi đổi mục con. */
const SidebarSubmenuList = ({
  items,
  pathname,
  expanded,
  can,
  onNavigate,
}: SidebarSubmenuListProps) => {
  const tNav = useTranslations("nav");
  const listRef = useRef<HTMLUListElement | null>(null);
  const [dot, setDot] = useState<{ y: number; ready: boolean; animate: boolean }>({
    y: 0,
    ready: false,
    animate: false,
  });

  const activeChildKey = items.find((child) => isNavChildActive(child, pathname))?.key ?? null;

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl || !expanded || !activeChildKey) return;

    const measure = () => {
      const activeEl = listEl.querySelector<HTMLElement>('[data-sub-active="true"]');
      if (!activeEl) {
        setDot((prev) => (prev.ready ? { y: 0, ready: false, animate: false } : prev));
        return;
      }
      const listRect = listEl.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      const nextY = Math.round((itemRect.top - listRect.top + itemRect.height / 2) * 10) / 10;
      if (nextY <= 0) return;

      setDot((prev) => {
        if (prev.ready && prev.y === nextY) return prev;
        return { y: nextY, ready: true, animate: prev.ready };
      });
    };

    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(listEl);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [activeChildKey, expanded]);

  return (
    <CollapsibleContent open={expanded} innerClassName="pt-1.5">
      <ul
        ref={listRef}
        className="before:bg-border relative ml-[1.35rem] py-1 before:absolute before:inset-y-2 before:left-[5px] before:w-px"
      >
        {dot.ready && Boolean(activeChildKey) && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-10 size-[11px] rounded-full bg-[#f53d00] ring-4 ring-[#f53d00]/15 dark:bg-[#ff7849] dark:ring-[#ff7849]/20"
            style={{
              transform: `translate3d(0, ${dot.y - 5.5}px, 0)`,
              transition: dot.animate ? "transform 480ms var(--ease-macos)" : "none",
            }}
          />
        )}
        {items.map((child) => {
          const childActive = child.key === activeChildKey;
          return (
            <li key={child.key}>
              <Link
                href={resolveNavChildHref(child, can)}
                onClick={onNavigate}
                tabIndex={expanded ? undefined : -1}
                data-sub-active={childActive ? "true" : undefined}
                aria-current={childActive ? "page" : undefined}
                className={cn(
                  "focus-visible:ring-ring/50 group relative flex items-center rounded-lg py-1.5 pr-2 pl-5 text-sm leading-snug transition-colors duration-200 outline-none focus-visible:ring-2",
                  childActive
                    ? "font-bold text-[#f53d00] dark:text-[#ff7849]"
                    : "font-medium text-[#526259] hover:text-[#f53d00] dark:text-[#b4c6bc] dark:hover:text-[#ff7849]",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 -translate-y-1/2 rounded-full transition-all duration-200",
                    childActive && !dot.ready
                      ? "left-0 size-[11px] bg-[#f53d00] ring-4 ring-[#f53d00]/15 dark:bg-[#ff7849] dark:ring-[#ff7849]/20"
                      : "left-[1px] size-2 bg-[#d3dcd7] group-hover:bg-[#f19768] dark:bg-white/20",
                  )}
                />
                <span>{tNav(child.labelKey)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </CollapsibleContent>
  );
};

interface AppSidebarContentProps {
  collapsed?: boolean;
  onNavigate?: () => void;
  /** Ngăn kéo trên mobile: chân menu đứng yên ở đáy, chỉ danh sách menu cuộn. */
  pinFooter?: boolean;
}

export const AppSidebarContent = ({
  collapsed = false,
  onNavigate,
  pinFooter = false,
}: AppSidebarContentProps) => {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const { can, canAny } = usePermissions();
  const navListRef = useRef<HTMLDivElement | null>(null);
  const [railPill, setRailPill] = useState<{ top: number; ready: boolean; animate: boolean }>({
    top: 0,
    ready: false,
    animate: false,
  });
  // Menu cha thu gọn thủ công; chỉ có hiệu lực trên đúng trang đang đứng, đổi trang thì mở lại.
  const [collapsedState, setCollapsedState] = useState<{ pathname: string; keys: string[] }>({
    pathname,
    keys: [],
  });
  const collapsedKeys = collapsedState.pathname === pathname ? collapsedState.keys : [];

  const visibleItems = APP_NAVIGATION.filter((item) => !item.hidden && canAny(item.policies));
  const activeItemKey = visibleItems.find((item) => isNavItemActive(item, pathname))?.key ?? null;

  const [prevCollapsed, setPrevCollapsed] = useState(collapsed);
  if (collapsed !== prevCollapsed) {
    setPrevCollapsed(collapsed);
    if (!collapsed && railPill.ready) {
      setRailPill({ top: 0, ready: false, animate: false });
    }
  }

  useEffect(() => {
    const listEl = navListRef.current;
    if (!listEl || !collapsed || !activeItemKey) return;

    const measure = () => {
      const activeEl = listEl.querySelector<HTMLElement>('[data-nav-active="true"]');
      if (!activeEl) {
        setRailPill((prev) => (prev.ready ? { top: 0, ready: false, animate: false } : prev));
        return;
      }
      const listRect = listEl.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      const nextTop = Math.round((itemRect.top - listRect.top) * 10) / 10;
      setRailPill((prev) => {
        if (prev.ready && prev.top === nextTop) return prev;
        return { top: nextTop, ready: true, animate: prev.ready };
      });
    };

    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(listEl);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [activeItemKey, collapsed]);

  return (
    <div
      className={cn(
        "bg-sidebar flex flex-col justify-between py-5 transition-[padding] duration-500 ease-[var(--ease-macos)]",
        collapsed ? "items-center px-2.5" : "px-3",
        pinFooter ? "min-h-0 flex-1 pt-0" : "h-full",
      )}
    >
      <div
        className={cn(
          "w-full space-y-6",
          collapsed && "flex flex-col items-center",
          pinFooter &&
            "-mx-3 min-h-0 w-auto flex-1 [scrollbar-width:none] overflow-y-auto overscroll-contain px-3 py-5",
        )}
      >
        <nav
          aria-label={tNav("sectionOperations")}
          className={cn("w-full", !collapsed && "[contain:inline-size]")}
        >
          <div ref={navListRef} className="relative space-y-2 py-0.5">
            {collapsed && railPill.ready && Boolean(activeItemKey) && (
              <>
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-0 -left-2.5 z-20 h-6 w-[3.5px] rounded-r-full bg-[#f53d00] dark:bg-[#ff7849]"
                  style={{
                    transform: `translate3d(0, ${railPill.top + 8}px, 0)`,
                    transition: railPill.animate ? "transform 480ms var(--ease-macos)" : "none",
                  }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-0 left-1/2 z-0 size-10 rounded-full border border-[#ffb899] bg-[#ffe8de] shadow-[0_4px_14px_-2px_rgba(245,61,0,0.26),0_1px_2px_rgba(23,37,30,0.06)] dark:border-[#7a3723] dark:bg-[#3d231a]"
                  style={{
                    transform: `translate3d(-50%, ${railPill.top}px, 0)`,
                    transition: railPill.animate ? "transform 480ms var(--ease-macos)" : "none",
                  }}
                />
              </>
            )}

            {visibleItems.map((item) => {
              const Icon = NAV_ICON_MAP[item.iconName];
              const href = resolveNavHref(item, can);
              const active = item.key === activeItemKey;
              const itemLabel = tNav(item.labelKey);
              const visibleChildren = item.children
                ? item.children.filter((child) => isNavChildVisible(child, can))
                : [];
              const hasChildren = visibleChildren.length > 0;
              const expanded =
                !collapsed && active && hasChildren && !collapsedKeys.includes(item.key);
              const useCollapsedPill = collapsed && railPill.ready && active;

              return (
                <div key={item.key}>
                  <MaybeTooltip enabled={collapsed} label={itemLabel}>
                    <Link
                      href={href}
                      data-nav-active={active ? "true" : undefined}
                      onClick={(event) => {
                        // Menu cha đang active: bấm lần nữa chỉ thu gọn / mở lại menu con, không chuyển trang.
                        if (
                          !collapsed &&
                          active &&
                          hasChildren &&
                          (item.key !== "crm" || pathname === href)
                        ) {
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
                        "focus-visible:ring-ring/50 group relative z-10 flex items-center rounded-full border text-sm font-semibold transition-all duration-300 ease-[var(--ease-macos)] outline-none focus-visible:ring-2 active:translate-y-0 active:scale-[0.985]",
                        collapsed
                          ? "mx-auto size-10 justify-center p-0"
                          : "gap-2.5 py-1.5 pr-3.5 pl-1.5",
                        active
                          ? useCollapsedPill
                            ? "border-transparent bg-transparent text-[#f53d00] shadow-none dark:text-[#ff7849]"
                            : "-translate-y-px border-[#ffd8c7] bg-[#fff5f0] text-[#f53d00] shadow-[0_3px_10px_-2px_rgba(245,61,0,0.14),0_1px_2px_rgba(23,37,30,0.04)] dark:border-[#5c2c1d] dark:bg-[#2b1a14] dark:text-[#ff7849]"
                          : collapsed
                            ? "border-border/60 bg-transparent text-[#526259] hover:border-[#ffd8c7] hover:bg-[#fff7f3]/80 hover:text-[#f53d00] dark:text-[#b4c6bc] dark:hover:border-[#5c2c1d] dark:hover:bg-[#2b1a14]/60 dark:hover:text-[#ff7849]"
                            : "border-border/85 bg-background/55 text-[#526259] shadow-[0_1px_2px_rgba(23,37,30,0.03)] hover:-translate-y-px hover:border-[#ffd8c7] hover:bg-[#fff7f3] hover:text-[#f53d00] dark:bg-white/[0.03] dark:text-[#b4c6bc] dark:hover:border-[#5c2c1d] dark:hover:bg-[#2b1a14]/70 dark:hover:text-[#ff7849]",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[var(--ease-macos)]",
                          active
                            ? useCollapsedPill
                              ? "bg-transparent text-[#f53d00] dark:text-[#ff7849]"
                              : "bg-[#ffe8de] text-[#f53d00] ring-1 ring-[#ffd2be]/80 ring-inset dark:bg-[#3d231a] dark:text-[#ff7849] dark:ring-white/10"
                            : NAV_IDLE_ICON_TONE[item.iconName],
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span
                        aria-hidden={collapsed}
                        className={cn(
                          "overflow-hidden leading-snug whitespace-nowrap transition-[max-width,opacity] duration-400 ease-[var(--ease-macos)]",
                          collapsed ? "max-w-0 opacity-0" : "max-w-44 truncate opacity-100",
                          // Ngăn kéo mobile không thu gọn: tên dài xuống dòng, không cắt "…".
                          pinFooter && "max-w-none min-w-0 text-balance whitespace-normal",
                        )}
                      >
                        {itemLabel}
                      </span>
                    </Link>
                  </MaybeTooltip>

                  {!collapsed && hasChildren && (
                    <SidebarSubmenuList
                      items={visibleChildren}
                      pathname={pathname}
                      expanded={expanded}
                      can={can}
                      onNavigate={onNavigate}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </div>

      <div className={cn("shrink-0", collapsed ? "flex flex-col items-center" : "-mx-3 -mb-5")}>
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

  const dockedWidth = hidden ? "0px" : collapsed ? "4.5rem" : "17rem";
  const peekWidth = collapsed ? "4.5rem" : "17rem";

  return (
    <>
      {/* Sidebar cố định bên trái: giữ nguyên trong DOM để trượt mượt bề rộng cả khi thu gọn (Ctrl+B) lẫn khi ẩn/hiện bằng nút ☰. */}
      <aside
        aria-hidden={hidden}
        inert={hidden ? true : undefined}
        className={cn(
          "border-sidebar-border bg-sidebar relative hidden shrink-0 overflow-x-clip lg:block",
          hidden ? "border-r-0 opacity-0" : "border-r opacity-100",
        )}
        style={{
          width: dockedWidth,
          transition:
            "width 500ms var(--ease-macos), opacity 350ms ease-out, border-color 350ms ease-out",
        }}
      >
        <div
          className="sticky top-16 h-[calc(100dvh-4rem)] [scrollbar-width:none] overflow-x-hidden overflow-y-auto"
          style={{
            width: collapsed ? "4.5rem" : "17rem",
            transition: "width 500ms var(--ease-macos)",
          }}
        >
          <AppSidebarContent collapsed={collapsed} />
        </div>
      </aside>

      {/* Dải cảm ứng mép trái + ngăn kéo nổi trượt mượt khi sidebar đang ở chế độ ẩn (`hidden`). */}
      {hidden && (
        <div
          className="fixed inset-y-0 left-0 z-40 hidden w-3 lg:block"
          onMouseEnter={beginPeek}
          onMouseLeave={endPeek}
        />
      )}
      <aside
        aria-hidden={!hidden || !peeking}
        inert={!hidden || !peeking ? true : undefined}
        onMouseEnter={beginPeek}
        onMouseLeave={endPeek}
        className={cn(
          "border-sidebar-border glass-surface fixed top-[4.5rem] bottom-2 left-2 z-50 hidden overflow-visible rounded-2xl border shadow-xl lg:block [&_.bg-sidebar]:bg-transparent",
          hidden && peeking
            ? "translate-x-0 opacity-100"
            : "pointer-events-none -translate-x-5 opacity-0",
        )}
        style={{
          width: peekWidth,
          transition:
            "transform 420ms var(--ease-macos), opacity 320ms ease-out, width 500ms var(--ease-macos)",
        }}
      >
        <div className="h-full overflow-hidden rounded-2xl">
          <AppSidebarContent collapsed={collapsed} onNavigate={() => setPeeking(false)} />
        </div>
      </aside>
    </>
  );
};
