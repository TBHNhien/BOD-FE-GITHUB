import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { TruncatedText } from "../data-display/TruncatedText";

export interface DonutLegendItem {
  key: string;
  label: string;
  /** Màu ô vuông; bỏ trống = không có ô (VD dòng "Tổng") nhưng vẫn giữ thẳng cột. */
  color?: string;
  /** Icon nhỏ thay cho ô màu lát vòng (dùng cho chỉ số phụ không vẽ lên Donut). */
  icon?: ReactNode;
  /** Vẽ đường kẻ đứt mảnh phía trên dòng này để tách lát Donut và chỉ số phụ. */
  dividerBefore?: boolean;
  /** Giá trị chính, đã format (có thể tô màu riêng). */
  value: ReactNode;
  /** Formatted percentage from the API, or an explicitly documented FE fallback. */
  share?: string;
}

interface DonutLegendProps {
  items: readonly DonutLegendItem[];
  columns?: 1 | 2;
  /** Bấm một dòng (VD drill-down tỉnh). */
  onItemClick?: (key: string) => void;
  /** Nhãn lát đang được rê chuột (đồng bộ 2 chiều với `DonutChart`). */
  hoveredLabel?: string | null;
  /** Callback khi rê chuột vào/ra dòng chú thích (đồng bộ với `DonutChart`). */
  onHoverChange?: (label: string | null) => void;
  className?: string;
}

/**
 * Chú giải chuẩn của mọi biểu đồ tròn (Donut Legend Rule): lưới 2 cột vừa nội dung —
 * cột số đứng ngay sau nhãn dài nhất và thẳng cột, không bị đẩy ra mép card.
 * Hỗ trợ highlight 2 chiều khi đồng bộ `hoveredLabel` / `onHoverChange` với `DonutChart`.
 */
const DonutLegendColumn = ({
  items,
  onItemClick,
  hoveredLabel,
  onHoverChange,
  className,
}: DonutLegendProps) => (
  <ul
    className={cn(
      "grid max-w-full min-w-0 grid-cols-[minmax(0,auto)_auto] items-center gap-x-3 gap-y-2 text-[11px]",
      className,
    )}
    onMouseLeave={onHoverChange ? () => onHoverChange(null) : undefined}
  >
    {items.map((item) => {
      const isSlice = Boolean(item.color);
      const interactiveHover = Boolean(onHoverChange) && isSlice;
      const isHovered = isSlice && hoveredLabel === item.label;
      const isDimmed = Boolean(hoveredLabel) && isSlice && !isHovered;

      const hoverHandlers = interactiveHover
        ? {
            onMouseEnter: () => onHoverChange!(item.label),
            onMouseLeave: () => onHoverChange!(null),
          }
        : {};

      const label = (
        <>
          {item.icon ? (
            <span aria-hidden className="inline-flex size-3 shrink-0 items-center justify-center">
              {item.icon}
            </span>
          ) : (
            <span aria-hidden className="inline-flex size-3 shrink-0 items-center justify-center">
              <span
                className={cn(
                  "size-2.5 rounded-xs transition-transform duration-150",
                  isHovered && "scale-125",
                )}
                style={{ backgroundColor: item.color ?? "transparent" }}
              />
            </span>
          )}
          <TruncatedText
            text={item.label}
            lines={1}
            className={cn(
              "text-foreground transition-colors duration-150",
              isHovered && "font-semibold",
            )}
          />
        </>
      );

      return (
        <li key={item.key} className="contents">
          {item.dividerBefore && (
            <span
              aria-hidden
              className="border-border/80 col-span-2 my-0.5 border-t border-dashed"
            />
          )}
          {onItemClick ? (
            <button
              type="button"
              onClick={() => onItemClick(item.key)}
              {...hoverHandlers}
              className={cn(
                "hover:bg-muted/40 focus-visible:ring-ring -mx-1 inline-flex min-w-0 cursor-pointer items-center gap-1.5 rounded-lg px-1 py-0.5 text-left transition-opacity duration-150 outline-none focus-visible:ring-2",
                isDimmed && "opacity-40",
              )}
            >
              {label}
            </button>
          ) : (
            <span
              {...hoverHandlers}
              className={cn(
                "inline-flex min-w-0 items-center gap-1.5 transition-opacity duration-150",
                interactiveHover && "cursor-pointer",
                isDimmed && "opacity-40",
              )}
            >
              {label}
            </span>
          )}
          <span
            {...hoverHandlers}
            className={cn(
              "text-foreground text-right font-semibold whitespace-nowrap tabular-nums transition-opacity duration-150",
              interactiveHover && "cursor-pointer",
              isDimmed && "opacity-40",
            )}
          >
            {item.value}
            {item.share !== undefined && (
              <span className="text-muted-foreground font-medium"> ({item.share})</span>
            )}
          </span>
        </li>
      );
    })}
  </ul>
);

/** Same row-wise split and dashed divider as Kinh Doanh > Doanh Thu. */
export const DonutLegend = ({
  items,
  columns = items.length >= 6 ? 2 : 1,
  className,
  ...props
}: DonutLegendProps) => {
  if (columns === 1) return <DonutLegendColumn items={items} className={className} {...props} />;
  return (
    <div className="grid w-full min-w-0 grid-cols-2">
      <DonutLegendColumn
        {...props}
        items={items.filter((_, i) => i % 2 === 0)}
        className={cn(className, "w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] pr-4")}
      />
      <DonutLegendColumn
        {...props}
        items={items.filter((_, i) => i % 2 === 1)}
        className={cn(
          className,
          "border-border w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] border-l border-dashed pl-4",
        )}
      />
    </div>
  );
};
