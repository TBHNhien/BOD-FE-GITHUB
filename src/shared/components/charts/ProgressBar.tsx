"use client";

import { cn } from "@/shared/utils/cn";
import { useChartReveal } from "./use-chart-reveal";

export type ProgressTone = "success" | "warning" | "danger" | "info" | "brand";

const TONE_CLASS: Record<ProgressTone, string> = {
  success: "bg-(--chart-1)",
  warning: "bg-(--chart-2)",
  danger: "bg-destructive",
  info: "bg-(--chart-4)",
  brand: "bg-(--chart-3)",
};

interface ProgressBarProps {
  /** 0–100. */
  value: number;
  tone?: ProgressTone;
  className?: string;
  ariaLabel: string;
}

export const ProgressBar = ({
  value,
  tone = "success",
  className,
  ariaLabel,
}: ProgressBarProps) => {
  const clamped = Math.max(0, Math.min(100, value));
  const { ref, revealed } = useChartReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("bg-muted h-2 w-full overflow-hidden rounded-full", className)}
    >
      <div
        className={cn("h-full rounded-full", TONE_CLASS[tone])}
        style={{
          width: revealed ? `${clamped}%` : "0%",
          transition: "width 1300ms var(--ease-macos)",
        }}
      />
    </div>
  );
};
