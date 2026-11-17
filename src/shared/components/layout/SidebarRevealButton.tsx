"use client";

import { PanelLeft, PanelLeftClose } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSidebarStore } from "@/shared/stores/use-sidebar-store";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

export const SidebarRevealButton = () => {
  const tNav = useTranslations("nav");
  const collapsed = useSidebarStore((s) => s.collapsed);
  const hidden = useSidebarStore((s) => s.hidden);
  const hideSidebar = useSidebarStore((s) => s.hideSidebar);
  const showSidebar = useSidebarStore((s) => s.showSidebar);

  if (!collapsed && !hidden) {
    return null;
  }

  const label = hidden ? tNav("showSidebar") : tNav("hideSidebar");
  const handleClick = hidden ? showSidebar : hideSidebar;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={handleClick}
          aria-label={label}
          className="border-border bg-card text-muted-foreground hover:border-primary/35 hover:text-primary focus-visible:ring-ring/50 hidden size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border shadow-2xs transition-colors outline-none focus-visible:ring-2 lg:inline-flex"
        >
          {hidden ? <PanelLeft className="size-4" /> : <PanelLeftClose className="size-4" />}
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
};
