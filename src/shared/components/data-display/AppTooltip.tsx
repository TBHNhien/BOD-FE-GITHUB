"use client";

import { useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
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

/**
 * Chuột: rê vào thì mở, click thì đóng (Radix tự xử lý). Cảm ứng: chạm để mở, chạm lần nữa để đóng.
 */
export const AppTooltip = ({
  content,
  children,
  side = "top",
  align = "center",
  sideOffset = 8,
  className,
}: AppTooltipProps) => {
  const [open, setOpen] = useState(false);
  // Trạng thái lúc ngón tay vừa chạm: Radix đóng tooltip ngay ở `pointerdown`, đọc ở `click` sẽ sai.
  const touchRef = useRef<{ wasOpen: boolean } | null>(null);

  const handlePointerDown = (event: PointerEvent) => {
    touchRef.current = event.pointerType === "mouse" ? null : { wasOpen: open };
  };

  const handleClick = (event: MouseEvent) => {
    const touch = touchRef.current;
    touchRef.current = null;
    if (!touch) return;
    // Chặn Radix đóng tooltip khi click.
    event.preventDefault();
    setOpen(!touch.wasOpen);
  };

  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger asChild onPointerDown={handlePointerDown} onClick={handleClick}>
        {children}
      </TooltipTrigger>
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
};
