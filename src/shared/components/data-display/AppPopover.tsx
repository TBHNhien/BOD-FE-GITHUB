"use client";

import type { ReactElement, ReactNode } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { cn } from "@/shared/utils/cn";

export interface AppPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Phần tử bấm để mở (nút); phải nhận ref. */
  trigger: ReactElement;
  children: ReactNode;
  align?: "start" | "center" | "end";
  ariaLabel?: string;
  className?: string;
}

/**
 * Bảng nổi neo vào nút: tự đóng khi bấm ra ngoài / Esc, tự lật và né mép màn hình
 * (cách mép 16px) nên không bị tràn khi nút nằm sát cạnh phải.
 */
export const AppPopover = ({
  open,
  onOpenChange,
  trigger,
  children,
  align = "end",
  ariaLabel,
  className,
}: AppPopoverProps) => (
  <Popover open={open} onOpenChange={onOpenChange}>
    <PopoverTrigger asChild>{trigger}</PopoverTrigger>
    <PopoverContent
      align={align}
      sideOffset={8}
      collisionPadding={16}
      aria-label={ariaLabel}
      className={cn(
        "border-border bg-card max-w-[calc(100vw-2rem)] gap-0 rounded-2xl border p-4 shadow-md ring-0",
        className,
      )}
    >
      {children}
    </PopoverContent>
  </Popover>
);
