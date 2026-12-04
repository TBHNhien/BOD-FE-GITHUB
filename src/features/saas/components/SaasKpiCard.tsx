import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { breakLabelNote } from "@/shared/utils/label.utils";

export type SaasKpiIconTone = "primary" | "success" | "info" | "warning" | "danger";

const ICON_COLOR_CLASS: Record<SaasKpiIconTone, string> = {
  primary: "text-primary",
  success: "text-success",
  info: "text-chart-4",
  warning: "text-warning",
  danger: "text-destructive",
};

interface SaasKpiCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  iconTone?: SaasKpiIconTone;
  delta?: string;
  deltaValue?: number;
  invertDelta?: boolean;
  compact?: boolean;
  mock?: boolean;
  featured?: boolean;
}

/** Ô KPI SaaS nền trắng phẳng `bg-card`: hàng trên icon nhỏ + nhãn, dưới là giá trị đậm và delta — canh top. */
export const SaasKpiCard = ({
  label,
  value,
  icon,
  iconTone = "primary",
  delta,
  deltaValue = 0,
  invertDelta = false,
  compact = false,
  mock = false,
  featured = false,
}: SaasKpiCardProps) => {
  const isGood = invertDelta ? deltaValue <= 0 : deltaValue >= 0;
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      data-mock={mock || undefined}
      className={cn(
        "bg-card flex min-w-0 flex-col items-start rounded-2xl border shadow-2xs",
        compact ? "px-3.5 py-3" : "px-4 py-3.5",
        mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
      )}
    >
      <div className="flex w-full items-start gap-2">
        <span
          className={cn(
            "mt-0.5 flex shrink-0 items-center justify-center [&_svg]:size-4",
            ICON_COLOR_CLASS[iconTone],
          )}
        >
          {icon}
        </span>
        <p
          className={cn(
            "min-w-0 flex-1 text-xs leading-snug whitespace-pre-line",
            featured ? "text-success font-semibold" : "text-muted-foreground font-medium",
          )}
        >
          {breakLabelNote(label)}
        </p>
      </div>

      <p
        className={cn(
          "mt-2 leading-tight font-bold tracking-[-0.025em] tabular-nums",
          featured ? "text-success text-2xl" : "text-foreground",
          !featured && (compact ? "text-xl" : "text-2xl"),
        )}
      >
        {value}
      </p>

      {Boolean(delta) && (
        <p
          className={cn(
            "mt-1 inline-flex items-center gap-0.5 text-xs font-bold tabular-nums",
            isGood ? "text-success" : "text-destructive",
          )}
        >
          <TrendIcon className="size-3.5 shrink-0" aria-hidden />
          {delta}
        </p>
      )}
    </article>
  );
};
