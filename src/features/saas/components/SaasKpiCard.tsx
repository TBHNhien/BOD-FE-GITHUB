import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { breakLabelNote } from "@/shared/utils/label.utils";

export type SaasKpiIconTone = "primary" | "success" | "info" | "warning" | "danger";

const ICON_TONE_CLASS: Record<SaasKpiIconTone, string> = {
  primary: "bg-brand-soft text-primary",
  success: "bg-success-soft text-success",
  info: "bg-chart-4/15 text-chart-4",
  warning: "bg-warning-soft text-warning",
  danger: "bg-destructive/12 text-destructive",
};

interface SaasKpiCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  iconTone?: SaasKpiIconTone;
  delta?: string;
  deltaValue?: number;
  invertDelta?: boolean;
  large?: boolean;
  mock?: boolean;
  featured?: boolean;
}

/** Ô KPI điều hành gọn theo chuẩn `02-design-system-fe.md` (icon tròn + nhãn trên, số neo `tabular-nums` dưới). */
export const SaasKpiCard = ({
  label,
  value,
  icon,
  iconTone = "primary",
  delta,
  deltaValue = 0,
  invertDelta = false,
  large = true,
  mock = true,
  featured = false,
}: SaasKpiCardProps) => {
  const isGood = invertDelta ? deltaValue <= 0 : deltaValue >= 0;
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      data-mock={mock || undefined}
      className={cn(
        "bg-card flex min-w-0 flex-col gap-2.5 rounded-2xl border px-4 py-3.5 shadow-2xs",
        mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full",
            large ? "size-8" : "size-7",
            ICON_TONE_CLASS[iconTone],
          )}
        >
          {icon}
        </span>
        <TruncatedText
          text={breakLabelNote(label)}
          lines={2}
          className={cn(
            "text-xs leading-snug whitespace-pre-line",
            featured ? "text-success font-semibold" : "text-muted-foreground font-medium",
          )}
        />
      </div>

      <div className="min-w-0">
        <p
          className={cn(
            "leading-tight font-extrabold tracking-[-0.025em] tabular-nums",
            featured
              ? "text-success text-3xl"
              : cn("text-foreground", large ? "text-2xl" : "text-xl"),
          )}
        >
          {value}
        </p>
        {Boolean(delta) && (
          <p
            className={cn(
              "mt-1 inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums",
              isGood ? "text-success" : "text-destructive",
            )}
          >
            <TrendIcon className="size-3.5 shrink-0" aria-hidden />
            {delta}
          </p>
        )}
      </div>
    </article>
  );
};
