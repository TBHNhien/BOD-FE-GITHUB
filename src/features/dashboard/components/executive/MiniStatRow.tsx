import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

export interface MiniStat {
  label: string;
  value: string;
  icon: ReactNode;
  /** Chuỗi delta đã format (VD `+21,4%`). */
  delta?: string;
  deltaValue?: number;
  /** Đảo nghĩa màu (VD chi tiền / thôi việc giảm là tốt). */
  invertDelta?: boolean;
}

interface MiniStatRowProps {
  items: readonly MiniStat[];
  className?: string;
}

/** Dải số liệu phẳng trong card (ngăn bằng hairline, không lồng card): icon + nhãn, số neo, delta. */
export const MiniStatRow = ({ items, className }: MiniStatRowProps) => (
  <dl
    className={cn(
      "border-border divide-border grid grid-cols-2 divide-x border-y py-3",
      items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4",
      className,
    )}
  >
    {items.map((item) => {
      const value = item.deltaValue ?? 0;
      const isGood = item.invertDelta ? value <= 0 : value >= 0;
      const TrendIcon = value >= 0 ? ArrowUpRight : ArrowDownRight;
      return (
        <div key={item.label} className="min-w-0 px-3 first:pl-0">
          <dt className="text-muted-foreground flex min-w-0 items-center gap-1.5 text-xs font-medium">
            <span className="text-primary shrink-0 [&>svg]:size-4">{item.icon}</span>
            <TruncatedText text={item.label} />
          </dt>
          <dd className="text-foreground mt-1 text-lg font-semibold tracking-tight tabular-nums">
            {item.value}
          </dd>
          {Boolean(item.delta) && (
            <dd
              className={cn(
                "inline-flex items-center gap-1 text-xs font-semibold tabular-nums",
                isGood ? "text-success" : "text-destructive",
              )}
            >
              <TrendIcon className="size-3.5" />
              {item.delta}
            </dd>
          )}
        </div>
      );
    })}
  </dl>
);
