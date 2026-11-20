import { cn } from "@/shared/utils/cn";
import { AI_BUDGET_NEAR_PERCENT } from "../constants/ai-usage.constants";

const toneClass = (percent: number) => {
  if (percent >= 100) return "bg-destructive";
  if (percent >= AI_BUDGET_NEAR_PERCENT) return "bg-warning";
  return "bg-chart-1";
};

interface BudgetMeterProps {
  percent: number;
  label: string;
  className?: string;
}

/** Thanh mức dùng ngân sách/hạn mức: xanh < 80%, vàng 80–99%, đỏ ≥ 100%. */
export const BudgetMeter = ({ percent, label, className }: BudgetMeterProps) => (
  <div
    role="meter"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={Math.min(Math.round(percent), 100)}
    className={cn("bg-muted h-2 w-full overflow-hidden rounded-full", className)}
  >
    <div
      className={cn("h-full rounded-full transition-[width]", toneClass(percent))}
      style={{ width: `${Math.min(Math.max(percent, 0), 100)}%` }}
    />
  </div>
);
