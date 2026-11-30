import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

interface HeroKpiProps {
  label: string;
  value: string;
  icon: ReactNode;
  /** Chuỗi delta đã format (VD `+18,4%`). */
  delta?: string;
  deltaValue?: number;
  /** Đảo nghĩa màu (VD chi phí / thôi việc giảm là tốt). */
  invertDelta?: boolean;
  hint?: string;
  /** Số neo lớn cho hàng KPI tài chính, nhỏ cho hàng KPI vận hành. */
  large?: boolean;
  /** KPI BE chưa trả — viền đứt vàng (Mock Data Marking Rule). */
  mock?: boolean;
}

/** Ô KPI gọn theo ảnh 1.1: icon tròn + nhãn ở hàng trên, số neo + delta bên dưới. */
export const HeroKpi = ({
  label,
  value,
  icon,
  delta,
  deltaValue = 0,
  invertDelta = false,
  hint,
  large = false,
  mock = false,
}: HeroKpiProps) => {
  const isGood = invertDelta ? deltaValue <= 0 : deltaValue >= 0;
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      data-mock={mock || undefined}
      className={cn(
        "bg-card flex min-w-0 flex-col justify-between gap-2 rounded-2xl border px-4 py-3.5 shadow-2xs",
        mock ? "border-warning/60 bg-warning-soft/25 border-dashed" : "border-border",
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          className={cn(
            "bg-brand-soft text-primary flex shrink-0 items-center justify-center rounded-full",
            large ? "size-8" : "size-7",
          )}
        >
          {icon}
        </span>
        <TruncatedText
          text={label}
          lines={large ? 1 : 2}
          className="text-muted-foreground text-xs leading-snug font-medium"
        />
      </div>
      <div className="min-w-0">
        <p
          className={cn(
            "text-foreground font-bold tracking-[-0.025em] tabular-nums",
            large ? "text-2xl" : "text-xl",
          )}
        >
          {value}
        </p>
        {Boolean(delta) && (
          <p
            className={cn(
              "mt-0.5 inline-flex items-center gap-1 text-xs font-semibold tabular-nums",
              isGood ? "text-success" : "text-destructive",
            )}
          >
            <TrendIcon className="size-3.5" />
            {delta}
          </p>
        )}
        {Boolean(hint) && <p className="text-muted-foreground mt-0.5 text-xs">{hint}</p>}
      </div>
    </article>
  );
};
