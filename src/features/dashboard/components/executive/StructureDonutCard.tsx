"use client";

import type { LucideIcon } from "lucide-react";
import { DonutChart, SectionCard, TruncatedText } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { RevenueStructureItem } from "../../types/executive.type";

interface StructureDonutCardProps {
  title: string;
  centerLabel: string;
  titleIcon: LucideIcon;
  items: readonly RevenueStructureItem[];
  /** Màu từng phần theo thứ tự (token). */
  colors: readonly string[];
  className?: string;
  /** Chỉ bật khi thẻ đang hiện số mẫu (BE chưa có API) — xem No Mock Fallback Rule. */
  mock?: boolean;
  /** Click legend (VD: drill-down Tỉnh). */
  onItemClick?: (key: string) => void;
}

/** Cơ cấu doanh thu / chi phí theo hạng mục. Vòng bên trái, chú giải bên phải khi card đủ rộng. */
export const StructureDonutCard = ({
  title,
  centerLabel,
  titleIcon,
  items,
  colors,
  className,
  mock = false,
  onItemClick,
}: StructureDonutCardProps) => {
  const hasAnyValue = items.some((item) => item.valueBillion !== null && item.valueBillion > 0);
  const total = items.reduce((sum, item) => sum + (item.valueBillion ?? 0), 0);

  return (
    <SectionCard mock={mock} centerBody titleIcon={titleIcon} title={title} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center gap-4 @min-[18rem]:flex-row">
          <div className="w-2/5 max-w-40 min-w-28 shrink">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasAnyValue}
              ariaLabel={title}
              segments={items.map((item, i) => ({
                label: item.label,
                value: item.valueBillion ?? 0,
                color: colors[i % colors.length],
              }))}
              center={
                <>
                  <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                    {hasAnyValue ? formatBillionVnd(total) : "—"}
                  </span>
                  <span className="text-muted-foreground text-xs">{centerLabel}</span>
                </>
              }
            />
          </div>
          <ul className="w-full min-w-0 flex-1 space-y-2 text-xs">
            {items.map((item, i) => {
              const valueNode =
                item.valueBillion !== null ? (
                  <>
                    {formatBillionVnd(item.valueBillion)}{" "}
                    <span className="text-muted-foreground font-medium">
                      ({item.percent ?? 0}%)
                    </span>
                  </>
                ) : (
                  "—"
                );
              const rowClass = "flex w-full items-center justify-between gap-2 text-left";
              if (onItemClick) {
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => onItemClick(item.key)}
                      className={`${rowClass} hover:bg-muted/40 focus-visible:ring-ring rounded-lg px-1 py-0.5 outline-none focus-visible:ring-2`}
                    >
                      <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                        <span
                          className="size-2.5 shrink-0 rounded-xs"
                          style={{ background: colors[i % colors.length] }}
                        />
                        <TruncatedText text={item.label} lines={1} className="text-foreground" />
                      </span>
                      <span className="text-foreground shrink-0 font-semibold tabular-nums">
                        {valueNode}
                      </span>
                    </button>
                  </li>
                );
              }
              return (
                <li key={item.key} className={rowClass}>
                  <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                    <span
                      className="size-2.5 shrink-0 rounded-xs"
                      style={{ background: colors[i % colors.length] }}
                    />
                    <TruncatedText text={item.label} lines={1} className="text-foreground" />
                  </span>
                  <span className="text-foreground shrink-0 font-semibold tabular-nums">
                    {valueNode}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
