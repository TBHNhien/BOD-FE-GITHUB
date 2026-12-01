import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { breakLabelNote } from "@/shared/utils/label.utils";

/** Tông nền đổ dần: đậm ở đáy thẻ, nhạt dần lên trên (Phân hệ 1). */
export type KpiTileTone = "success" | "warning" | "info";

export const KPI_TONE_GRADIENT: Record<KpiTileTone, string> = {
  success: "bg-linear-to-t from-success/12 via-success/4 to-transparent",
  warning: "bg-linear-to-t from-warning/12 via-warning/4 to-transparent",
  info: "bg-linear-to-t from-chart-4/12 via-chart-4/4 to-transparent",
};

interface KpiTileProps {
  label: string;
  value: string;
  icon?: ReactNode;
  /** Chuỗi delta đã format (VD `+18,4%`). */
  delta?: string;
  /** Dương = tốt (xanh), âm = xấu (đỏ). `invert` đảo nghĩa (VD chi phí tăng là xấu). */
  deltaValue?: number;
  invertDelta?: boolean;
  hint?: string;
  /** KPI này BE chưa trả — viền đứt + tông vàng nhạt. */
  mock?: boolean;
  className?: string;
  /** Đổi màu số neo + icon (VD ô "Chậm tiến độ" tông cam). */
  accent?: "warning";
  tone?: KpiTileTone;
}

/** Ô KPI `px-5 py-4`; số neo `text-2xl bold`. Dùng trong dải KPI, ngăn cách nhau bằng hairline hoặc lưới gap-4. */
export const KpiTile = ({
  label,
  value,
  icon,
  delta,
  deltaValue = 0,
  invertDelta = false,
  hint,
  mock = false,
  className,
  accent,
  tone,
}: KpiTileProps) => {
  const isGood = invertDelta ? deltaValue <= 0 : deltaValue >= 0;
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      data-mock={mock || undefined}
      className={cn(
        "bg-card flex items-start gap-3.5 rounded-2xl border px-5 py-4 shadow-2xs",
        mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
        accent === "warning" && "bg-warning-soft",
        tone && KPI_TONE_GRADIENT[tone],
        className,
      )}
    >
      {Boolean(icon) && (
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center [&_svg]:size-8",
            accent === "warning" ? "text-warning" : "text-primary",
          )}
        >
          {icon}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-muted-foreground text-xs leading-snug font-medium whitespace-pre-line">
          {breakLabelNote(label)}
        </p>
        <p
          className={cn(
            "mt-0.5 text-2xl font-bold tracking-[-0.025em] tabular-nums",
            accent === "warning" ? "text-warning" : "text-foreground",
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
