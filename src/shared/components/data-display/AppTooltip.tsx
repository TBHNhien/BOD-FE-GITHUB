"use client";

import type { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { cn } from "@/shared/utils/cn";

export interface AppTooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  className?: string;
}

export const AppTooltip = ({
  content,
  children,
  side = "top",
  align = "center",
  sideOffset = 8,
  className,
}: AppTooltipProps) => (
  <Tooltip>
    <TooltipTrigger asChild>{children}</TooltipTrigger>
    <TooltipContent
      side={side}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "border-border bg-popover text-popover-foreground max-w-xs rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed whitespace-normal shadow-lg",
        "[&>svg]:bg-popover [&>svg]:fill-popover",
        className,
      )}
    >
      {content}
    </TooltipContent>
  </Tooltip>
);
