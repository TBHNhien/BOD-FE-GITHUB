import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

interface ProgressRingProps {
  /** 0–100 */
  percent: number;
  size?: number;
  strokeWidth?: number;
  /** Nội dung giữa vòng (mặc định: số %). */
  children?: ReactNode;
  className?: string;
  label: string;
}

/** Vòng tiến độ SVG: vòng xanh đầy theo %, nền hairline. */
export const ProgressRing = ({
  percent,
  size = 56,
  strokeWidth = 5,
  children,
  className,
  label,
}: ProgressRingProps) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-border"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped / 100)}
          className="stroke-success transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <span className="text-foreground absolute inset-0 flex items-center justify-center text-xs font-bold tabular-nums">
        {children ?? `${Math.round(clamped)}%`}
      </span>
    </div>
  );
};
