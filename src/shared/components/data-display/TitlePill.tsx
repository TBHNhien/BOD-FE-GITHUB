import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

export type TitlePillTone = "primary" | "warning";

const TONE_CLASS: Record<TitlePillTone, string> = {
  primary: "from-primary to-chart-1 text-primary-foreground",
  warning: "from-chart-3 to-chart-3/85 text-primary-foreground",
};

interface TitlePillProps {
  children: ReactNode;
  tone?: TitlePillTone;
  /** Thẻ tiêu đề (mặc định `h2`). */
  as?: "h2" | "h3";
  className?: string;
}

/** Tiêu đề đầu mục dạng viên thuốc bo tròn, đổ gradient xanh (hoặc cam cho cảnh báo) — theo ảnh thiết kế của sếp. */
export const TitlePill = ({
  children,
  tone = "primary",
  as: Tag = "h2",
  className,
}: TitlePillProps) => (
  <Tag
    className={cn(
      "inline-flex max-w-full items-center rounded-full bg-linear-to-r px-4 py-1.5 text-sm leading-snug font-bold tracking-tight shadow-2xs",
      TONE_CLASS[tone],
      className,
    )}
  >
    {children}
  </Tag>
);
