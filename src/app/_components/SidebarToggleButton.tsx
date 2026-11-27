"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

const emptySubscribe = () => () => {};

interface SidebarToggleButtonProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const SidebarToggleButton = ({ collapsed, onToggle }: SidebarToggleButtonProps) => {
  const tNav = useTranslations("nav");
  const isApple = useSyncExternalStore(
    emptySubscribe,
    () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent),
    () => false,
  );

  const label = collapsed ? tNav("expandSidebar") : tNav("collapseSidebar");
  const shortcut = isApple ? "⌘B" : "Ctrl+B";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onToggle}
          aria-label={label}
          aria-expanded={!collapsed}
          aria-keyshortcuts="Control+B Meta+B"
          className={`border-border bg-muted/80 text-muted-foreground hover:border-primary/30 hover:text-primary focus-visible:ring-ring/50 flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors outline-none focus-visible:ring-2 active:scale-95 ${collapsed ? "size-9" : "size-8"}`}
        >
          <svg
            viewBox="0 0 24 24"
            width={15}
            height={15}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {!collapsed && (
              <path
                d="M3 5a2 2 0 0 1 2-2h5v18H5a2 2 0 0 1-2-2z"
                fill="currentColor"
                fillOpacity={0.16}
                stroke="none"
              />
            )}
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M10 3v18" />
            <path d="M6 8h1M6 12h1M6 16h1" />
          </svg>
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">
        {label} ({shortcut})
      </TooltipContent>
    </Tooltip>
  );
};
