"use client";

import { UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { HrHiresLeavers } from "../../types/hr.type";

const BAR_H = 120;

interface PairProps {
  label: string;
  previous: number;
  current: number;
  deltaPercent: number | null;
  /** Giảm là tốt (nghỉ việc). */
  lowerIsBetter?: boolean;
  max: number;
}

const Pair = ({ label, previous, current, deltaPercent, lowerIsBetter, max }: PairProps) => {
  const good = deltaPercent === null || (lowerIsBetter ? deltaPercent <= 0 : deltaPercent >= 0);
  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <span
        className={cn(
          "rounded-lg px-2 py-0.5 text-xs font-bold tabular-nums",
          good ? "bg-success-soft text-success" : "bg-destructive/10 text-destructive",
        )}
      >
        {deltaPercent === null ? "—" : formatSignedPercent(deltaPercent)}
      </span>
      {/* Cung tròn có mũi tên từ cột kỳ trước sang cột kỳ này. */}
      <svg viewBox="0 0 80 18" aria-hidden className="text-muted-foreground -mb-1 h-4 w-20">
        <path
          d="M14 16 Q40 -6 64 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <polygon points="68,16 58,15 62,9" fill="currentColor" />
      </svg>
      <div className="flex items-end gap-2" style={{ height: BAR_H }}>
        {[
          { value: previous, color: "bg-muted-foreground/40" },
          { value: current, color: "bg-(--chart-1)" },
        ].map((bar, i) => (
          <div key={i} className="flex h-full w-9 flex-col items-center justify-end gap-1">
            <span className="text-foreground text-xs font-semibold tabular-nums">
              {formatNumber(bar.value)}
            </span>
            <div
              className={cn("w-full rounded-t-md", bar.color)}
              style={{ height: `${(bar.value / max) * 100 - 14}%`, minHeight: 4 }}
            />
          </div>
        ))}
      </div>
      <span className="text-foreground text-sm font-medium">{label}</span>
    </div>
  );
};

/** So sánh tuyển mới / nghỉ việc giữa kỳ trước và kỳ này (BE `hr-overview`). */
export const HrHiresLeaversCard = ({
  data,
  period,
  className,
}: {
  data: HrHiresLeavers;
  /** Kỳ đang lọc — quyết định nhãn "Quý trước/này" hay "Năm trước/này". */
  period: "quarter" | "year";
  className?: string;
}) => {
  const t = useTranslations("overview.hr.hiresLeavers");
  const max = Math.max(
    1,
    data.hiresPrevious,
    data.hiresCurrent,
    data.leaversPrevious,
    data.leaversCurrent,
  );

  return (
    <SectionCard stretch titleIcon={UserPlus} title={t("title")} className={className}>
      <div className="flex gap-4">
        <Pair
          label={t("hires")}
          previous={data.hiresPrevious}
          current={data.hiresCurrent}
          deltaPercent={data.hiresDeltaPercent}
          max={max}
        />
        <Pair
          label={t("leavers")}
          previous={data.leaversPrevious}
          current={data.leaversCurrent}
          deltaPercent={data.leaversDeltaPercent}
          lowerIsBetter
          max={max}
        />
      </div>
      <ul className="text-muted-foreground mt-4 flex items-center justify-center gap-5 text-xs font-medium">
        <li className="inline-flex items-center gap-1.5">
          <span className="bg-muted-foreground/40 size-2.5 rounded-xs" />
          {t(`previous.${period}`)}
        </li>
        <li className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-(--chart-1)" />
          {t(`current.${period}`)}
        </li>
      </ul>
    </SectionCard>
  );
};
