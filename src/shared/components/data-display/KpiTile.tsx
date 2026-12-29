import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { breakLabelNote } from "@/shared/utils/label.utils";

/** Màu icon theo ngữ cảnh (không đổ nền gradient). */
export type KpiTileTone = "primary" | "success" | "warning" | "info" | "danger";

const ICON_COLOR_CLASS: Record<KpiTileTone, string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  info: "text-chart-4",
  danger: "text-destructive",
};

interface KpiTileProps {
  label: string;
  value: string;
  icon?: ReactNode;
  /** Màu icon trơn (không thêm nền sau icon). */
  iconTone?: KpiTileTone;
  /** Chuỗi delta đã format (VD `+18,4%`). */
  delta?: string;
  /** Dương = tốt (xanh), âm = xấu (đỏ). `invert` đảo nghĩa (VD chi phí tăng là xấu). */
  deltaValue?: number;
  invertDelta?: boolean;
  hint?: string;
  /** KPI này BE chưa trả — viền đứt + tông vàng nhạt. */
  mock?: boolean;
  /** Dùng bề mặt chuẩn, vẫn giữ data-mock khi cần trình bày dữ liệu mẫu trung tính. */
  highlightMock?: boolean;
  className?: string;
  align?: "start" | "center";
  valueClassName?: string;
  /** Đổi màu số neo + icon (VD ô "Chậm tiến độ" tông cam). */
  accent?: "warning";
}

/** Ô KPI nền trắng phẳng `bg-card`; hàng trên icon nhỏ + nhãn, dưới là giá trị đậm và delta — luôn canh top. */
export const KpiTile = ({
  label,
  value,
  icon,
  iconTone = "primary",
  delta,
  deltaValue = 0,
  invertDelta = false,
  hint,
  mock = false,
  highlightMock = true,
  className,
  align = "start",
  valueClassName,
  accent,
}: KpiTileProps) => {
  const isGood = invertDelta ? deltaValue <= 0 : deltaValue >= 0;
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      data-mock={mock || undefined}
      className={cn(
        "bg-card flex flex-col items-start rounded-2xl border px-4 py-3.5 shadow-2xs transition-[border-color,box-shadow] duration-250 ease-[var(--ease-macos)] hover:shadow-[0_6px_18px_-8px_rgba(23,37,30,0.08)]",
        mock && highlightMock
          ? "border-warning/90 bg-warning-soft/25 border-dashed"
          : "border-border",
        accent === "warning" && "border-warning/50 bg-warning-soft/70",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className={cn("flex w-full items-start gap-2", align === "center" && "justify-center")}>
        {Boolean(icon) && (
          <span
            className={cn(
              "mt-0.5 flex shrink-0 items-center justify-center [&_svg]:size-4",
              accent === "warning" ? "text-warning" : ICON_COLOR_CLASS[iconTone],
            )}
          >
            {icon}
          </span>
        )}
        <p
          className={cn(
            "text-muted-foreground min-w-0 text-xs leading-snug font-medium whitespace-pre-line",
            align === "start" && "flex-1",
          )}
        >
          {breakLabelNote(label)}
        </p>
      </div>
      <p
        className={cn(
          "mt-2 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums",
          accent === "warning" ? "text-warning" : "text-foreground",
          valueClassName,
        )}
      >
        {value}
      </p>
      {Boolean(delta) && (
        <p
          className={cn(
            "mt-1 inline-flex items-center gap-1 text-xs font-bold tabular-nums",
            isGood ? "text-success" : "text-destructive",
          )}
        >
          <TrendIcon className="size-3.5 shrink-0" aria-hidden />
          {delta}
        </p>
      )}
      {Boolean(hint) && <p className="text-muted-foreground mt-0.5 text-xs">{hint}</p>}
    </article>
  );
};
