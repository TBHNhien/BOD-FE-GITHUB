import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

export type StatusTone = "success" | "warning" | "info" | "danger" | "neutral";

const TONE_CLASS: Record<StatusTone, string> = {
  success:
    "bg-emerald-50 text-emerald-800 border-emerald-200/90 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70",
  warning:
    "bg-amber-50 text-amber-800 border-amber-200/90 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70",
  info: "bg-orange-50 text-orange-800 border-orange-200/90 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/70",
  danger:
    "bg-rose-50 text-rose-800 border-rose-200/90 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70",
  neutral:
    "bg-stone-100 text-stone-700 border-stone-200/90 dark:bg-stone-800/80 dark:text-stone-300 dark:border-stone-700",
};

interface StatusBadgeProps {
  tone?: StatusTone;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}

export const StatusBadge = ({
  tone = "neutral",
  dot = false,
  children,
  className,
}: StatusBadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
      TONE_CLASS[tone],
      className,
    )}
  >
    {dot && <span className="size-1.5 rounded-full bg-current" />}
    {children}
  </span>
);
