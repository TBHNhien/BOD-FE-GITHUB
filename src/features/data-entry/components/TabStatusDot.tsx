"use client";

import { CheckCircle2, CircleDashed, CircleDot } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { TabCompletionStatus } from "../types/data-entry.type";

interface TabStatusDotProps {
  status: TabCompletionStatus;
  /** Tab đang active nền cam thương hiệu cần đổi màu icon sang sáng hơn để giữ tương phản. */
  inverted?: boolean;
  className?: string;
}

/** Biểu tượng trạng thái hoàn thiện tab (✓ đủ · ◐ nhập dở · ○ chưa nhập) — không dùng màu đơn độc. */
export const TabStatusDot = ({ status, inverted = false, className }: TabStatusDotProps) => {
  const t = useTranslations("dataEntry.status");
  const label = t(status);

  if (status === "complete") {
    return (
      <span className={cn("inline-flex shrink-0 items-center", className)}>
        <CheckCircle2
          aria-hidden
          className={cn("size-3.5", inverted ? "text-brand-foreground" : "text-success")}
        />
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  if (status === "partial") {
    return (
      <span className={cn("inline-flex shrink-0 items-center", className)}>
        <CircleDot
          aria-hidden
          className={cn("size-3.5", inverted ? "text-brand-foreground" : "text-warning")}
        />
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex shrink-0 items-center", className)}>
      <CircleDashed
        aria-hidden
        className={cn(
          "size-3.5",
          inverted ? "text-brand-foreground/80" : "text-muted-foreground/75",
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
};
