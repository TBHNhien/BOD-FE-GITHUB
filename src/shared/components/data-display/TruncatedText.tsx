"use client";

import { useCallback, useRef, useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { cn } from "@/shared/utils/cn";

export interface TruncatedTextProps {
  text: string;
  lines?: 1 | 2 | 3;
  as?: "p" | "span" | "div";
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  className?: string;
  tooltipClassName?: string;
}

// `pr-px`: móc của "ư"/"ự" (Be Vietnam Pro) thò ra ngoài bề rộng chữ, bị `overflow: hidden` cắt mất.
const LINE_CLAMP_CLASS: Record<1 | 2 | 3, string> = {
  1: "truncate pr-px",
  2: "line-clamp-2 pr-px",
  3: "line-clamp-3 pr-px",
};

const isElementOverflowing = (el: HTMLElement | null): boolean => {
  if (!el) return false;
  return el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
};

export const TruncatedText = ({
  text,
  lines = 2,
  as: Tag = "p",
  side = "top",
  align = "start",
  className,
  tooltipClassName,
}: TruncatedTextProps) => {
  const elementRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  const setRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;
  }, []);

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    if (!nextOpen) {
      setOpen(false);
      return;
    }
    if (isElementOverflowing(elementRef.current)) {
      setOpen(true);
    }
  }, []);

  return (
    <Tooltip open={open} onOpenChange={handleOpenChange}>
      <TooltipTrigger asChild>
        <Tag ref={setRef as never} className={cn(LINE_CLAMP_CLASS[lines], className)}>
          {text}
        </Tag>
      </TooltipTrigger>
      <TooltipContent
        side={side}
        align={align}
        sideOffset={6}
        className={cn(
          "max-w-sm rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-normal shadow-lg",
          tooltipClassName,
        )}
      >
        {text}
      </TooltipContent>
    </Tooltip>
  );
};
