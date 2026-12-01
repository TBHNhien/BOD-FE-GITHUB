"use client";

import type { LucideIcon } from "lucide-react";
import { DonutChart, SectionCard } from "@/shared/components";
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
  /** Mặc định là dữ liệu mẫu; chỉ tắt khi số liệu lấy từ BE thật. */
  mock?: boolean;
}

/** Cơ cấu doanh thu / chi phí theo hạng mục (doanh thu: mock; chi phí: thật khi có khoản nhập). Vòng ở trên, chú giải bên dưới. */
export const StructureDonutCard = ({
  title,
  centerLabel,
  titleIcon,
  items,
  colors,
  className,
  mock = true,
}: StructureDonutCardProps) => {
  const total = items.reduce((sum, item) => sum + item.valueBillion, 0);

  return (
    <SectionCard mock={mock} titleIcon={titleIcon} title={title} className={className}>
      <div className="flex flex-col items-center gap-4">
        <DonutChart
          size={160}
          thickness={32}
          showPercent
          ariaLabel={title}
          segments={items.map((item, i) => ({
            label: item.label,
            value: item.valueBillion,
            color: colors[i % colors.length],
          }))}
          center={
            <>
              <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                {formatBillionVnd(total)}
              </span>
              <span className="text-muted-foreground text-xs">{centerLabel}</span>
            </>
          }
        />
        <ul className="w-full space-y-2 text-xs">
          {items.map((item, i) => (
            <li key={item.key} className="flex items-center justify-between gap-2">
              <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                <span
                  className="size-2.5 shrink-0 rounded-xs"
                  style={{ background: colors[i % colors.length] }}
                />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="text-foreground shrink-0 font-semibold tabular-nums">
                {formatBillionVnd(item.valueBillion)} ({item.percent}%)
              </span>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
};
