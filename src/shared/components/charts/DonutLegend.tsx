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
  /** Tỷ trọng, đã format kèm `%` — hiện mờ trong ngoặc sau giá trị. */
  share?: string;
}

interface DonutLegendProps {
  items: readonly DonutLegendItem[];
  /** Bấm một dòng (VD drill-down tỉnh). */
  onItemClick?: (key: string) => void;
  className?: string;
}

/**
 * Chú giải chuẩn của mọi biểu đồ tròn (Donut Legend Rule): lưới 2 cột vừa nội dung —
 * cột số đứng ngay sau nhãn dài nhất và thẳng cột, không bị đẩy ra mép card.
 * Dòng dùng `display: contents` (không cần `subgrid`) để chạy cả trên trình duyệt/điện thoại cũ.
 */
export const DonutLegend = ({ items, onItemClick, className }: DonutLegendProps) => (
  <ul
    className={cn(
      "grid max-w-full min-w-0 grid-cols-[minmax(0,auto)_auto] items-center gap-x-3 gap-y-2 text-[11px]",
      className,
    )}
  >
    {items.map((item) => {
      const label = (
        <>
          {item.icon ? (
            <span aria-hidden className="inline-flex size-3 shrink-0 items-center justify-center">
              {item.icon}
            </span>
          ) : (
            <span aria-hidden className="inline-flex size-3 shrink-0 items-center justify-center">
              <span
                className="size-2.5 rounded-xs"
                style={{ backgroundColor: item.color ?? "transparent" }}
              />
            </span>
          )}
          <TruncatedText text={item.label} lines={1} className="text-foreground" />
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
              className="hover:bg-muted/40 focus-visible:ring-ring -mx-1 inline-flex min-w-0 items-center gap-1.5 rounded-lg px-1 py-0.5 text-left outline-none focus-visible:ring-2"
            >
              {label}
            </button>
          ) : (
            <span className="inline-flex min-w-0 items-center gap-1.5">{label}</span>
          )}
          <span className="text-foreground text-right font-semibold whitespace-nowrap tabular-nums">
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
