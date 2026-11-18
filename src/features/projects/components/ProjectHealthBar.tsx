"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { formatDecimal } from "@/shared/utils/format.utils";

interface ProjectHealthBarProps {
  progress: number;
  costUsedPercent: number;
  isCostOverrun: boolean;
  size?: "sm" | "md";
  className?: string;
}

const clampPercent = (value: number): number => Math.min(100, Math.max(0, value));

/**
 * Thanh tô = tiến độ, vạch đứng = % dự toán đã chi.
 * Vạch chạy vượt phần tô quá ngưỡng cho phép thì cả thanh chuyển tông cảnh báo.
 */
export const ProjectHealthBar = ({
  progress,
  costUsedPercent,
  isCostOverrun,
  size = "sm",
  className,
}: ProjectHealthBarProps) => {
  const t = useTranslations("projects.health");
  const markerX = Math.min(99.5, Math.max(0.5, clampPercent(costUsedPercent)));

  return (
    <svg
      viewBox="0 0 100 12"
      preserveAspectRatio="none"
      role="img"
      aria-label={t("ariaLabel", { progress, cost: formatDecimal(costUsedPercent) })}
      className={cn("w-full overflow-visible", size === "md" ? "h-3" : "h-2.5", className)}
    >
      <title>{t("legend")}</title>
      <rect y="3" width="100" height="6" rx="3" className="fill-muted" />
      <rect
        y="3"
        width={clampPercent(progress)}
        height="6"
        rx="3"
        className={isCostOverrun ? "fill-warning" : "fill-primary"}
      />
      <line
        x1={markerX}
        x2={markerX}
        y1="0"
        y2="12"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className={isCostOverrun ? "stroke-warning" : "stroke-foreground/70"}
      />
    </svg>
  );
};
