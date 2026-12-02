import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

export type TitlePillTone = "primary" | "warning";

const TONE_CLASS: Record<TitlePillTone, string> = {
  primary: "text-foreground",
  warning: "text-warning",
};

interface TitlePillProps {
  children: ReactNode;
  tone?: TitlePillTone;
  /** Thẻ tiêu đề (mặc định `h2`). */
  as?: "h2" | "h3";
  className?: string;
}

/** Tiêu đề đầu mục chữ thường trên nền card (không nền pill, không viền capsule). */
export const TitlePill = ({
  children,
  tone = "primary",
  as: Tag = "h2",
  className,
}: TitlePillProps) => (
  <Tag
    className={cn(
      "inline-flex max-w-full items-center gap-2 text-sm leading-snug font-semibold tracking-tight",
      TONE_CLASS[tone],
      className,
    )}
  >
    {children}
  </Tag>
);
