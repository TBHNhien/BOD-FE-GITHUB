import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

export type StatusTone = "success" | "warning" | "info" | "danger" | "neutral";

const TONE_CLASS: Record<StatusTone, string> = {
  success:
    "bg-[#e7f6ee] text-[#096e46] border-[#c5e8d5] dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70",
  warning:
    "bg-[#fff5df] text-[#b56d0b] border-[#f6dfa4] dark:bg-amber-950/55 dark:text-[#ffd17e] dark:border-amber-800/60",
  info: "bg-[#edf5ff] text-[#1d5bbf] border-[#cbe0ff] dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70",
  danger:
    "bg-rose-50 text-rose-800 border-rose-200/90 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70",
  neutral:
    "bg-[#eef3f0] text-[#45554c] border-[#dce5df] dark:bg-emerald-950/35 dark:text-[#b8c9bf] dark:border-[#2a3b32]",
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
