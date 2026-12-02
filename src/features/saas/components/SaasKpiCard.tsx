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

const TONE_GRADIENT_CLASS: Record<SaasKpiIconTone, string> = {
  primary: "bg-linear-to-t from-primary/12 via-primary/4 to-transparent",
  success: "bg-linear-to-t from-success/12 via-success/4 to-transparent",
  info: "bg-linear-to-t from-chart-4/12 via-chart-4/4 to-transparent",
  warning: "bg-linear-to-t from-warning/12 via-warning/4 to-transparent",
  danger: "bg-linear-to-t from-destructive/12 via-destructive/4 to-transparent",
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

/** Ô KPI SaaS theo chuẩn `02-design-system-fe.md`: icon trơn, canh top, gradient đổ từ đáy, số tăng/giảm in đậm. */
export const SaasKpiCard = ({
  label,
  value,
  icon,
  iconTone = "primary",
  delta,
  deltaValue = 0,
  invertDelta = false,
  compact = false,
  mock = true,
  featured = false,
}: SaasKpiCardProps) => {
  const isGood = invertDelta ? deltaValue <= 0 : deltaValue >= 0;
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      data-mock={mock || undefined}
      className={cn(
        "bg-card @container min-w-0 rounded-2xl border shadow-2xs",
        compact ? "px-3 py-3" : "px-4 py-3.5",
        mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
        TONE_GRADIENT_CLASS[iconTone],
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-2",
          compact
            ? "min-[1600px]:flex-row min-[1600px]:items-start min-[1600px]:gap-2.5 @min-[14rem]:flex-row @min-[14rem]:items-start @min-[14rem]:gap-2.5"
            : "2xl:flex-row 2xl:items-start 2xl:gap-3.5 @min-[12.5rem]:flex-row @min-[12.5rem]:items-start @min-[12.5rem]:gap-3.5",
        )}
      >
        <span
          className={cn(
            "flex shrink-0 items-center justify-center",
            compact ? "size-7 [&_svg]:size-6" : "size-9 [&_svg]:size-7",
            ICON_COLOR_CLASS[iconTone],
          )}
        >
          {icon}
        </span>

        <div className="min-w-0 flex-1 space-y-0.5">
          <p
            className={cn(
              "text-xs leading-snug whitespace-pre-line",
              featured ? "text-success font-semibold" : "text-muted-foreground font-medium",
            )}
          >
            {breakLabelNote(label)}
          </p>
          <p
            className={cn(
              "leading-tight font-bold tracking-[-0.025em] tabular-nums",
              featured ? "text-success text-2xl" : "text-foreground",
              !featured && (compact ? "text-lg" : "text-2xl"),
            )}
          >
            {value}
          </p>
          {Boolean(delta) && (
            <p
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-bold tabular-nums",
                isGood ? "text-success" : "text-destructive",
              )}
            >
              <TrendIcon className="size-3.5 shrink-0" aria-hidden />
              {delta}
            </p>
          )}
        </div>
      </div>
    </article>
  );
};
