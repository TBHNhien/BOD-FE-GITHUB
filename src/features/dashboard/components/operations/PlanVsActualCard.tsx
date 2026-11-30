"use client";

import { useTranslations } from "next-intl";
import {
  ProgressBar,
  SectionCard,
  StatusBadge,
  TruncatedText,
  type ProgressTone,
  type StatusTone,
} from "@/shared/components";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { OperationsExtraData } from "../../types/operations.type";

interface PlanVsActualCardProps {
  items: OperationsExtraData["planVsActual"];
}

/** MOCK: số kế hoạch (budget) chưa có trên BE. Mỗi chỉ tiêu một hàng: nhãn · thanh · thực tế / kế hoạch · huy hiệu %. */
export const PlanVsActualCard = ({ items }: PlanVsActualCardProps) => {
  const t = useTranslations("overview.operations.planVsActual");

  return (
    <SectionCard
      mock
      title={t("title")}
      subtitle={t("subtitle")}
      headerRight={
        <ul className="text-muted-foreground flex items-center gap-3 text-xs font-medium">
          <li className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-xs" style={{ background: "var(--chart-1)" }} />
            {t("legendActual")}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <span className="bg-muted-foreground/30 size-2.5 rounded-xs" />
            {t("legendPlan")}
          </li>
        </ul>
      }
    >
      <ul className="space-y-3.5">
        {items.map((item) => {
          const percent =
            item.planBillion === 0 ? 0 : (item.actualBillion / item.planBillion) * 100;
          // Doanh thu/lợi nhuận vượt kế hoạch là tốt; chi phí vượt kế hoạch là cảnh báo.
          const isGood = item.isCost ? percent <= 100 : percent >= 100;
          const tone: ProgressTone = isGood ? "success" : "warning";
          const badgeTone: StatusTone = isGood ? "success" : "warning";

          return (
            <li
              key={item.key}
              className="grid grid-cols-[6.5rem_minmax(2.5rem,1fr)_auto_auto] items-center gap-3 text-xs"
            >
              <TruncatedText
                text={item.label}
                className="text-foreground text-sm leading-snug font-medium"
              />
              <ProgressBar
                ariaLabel={item.label}
                value={Math.min(100, percent)}
                tone={tone}
                className="h-1.5"
              />
              <span className="text-muted-foreground tabular-nums">
                <span className="text-foreground font-semibold">
                  {formatBillionVnd(item.actualBillion)}
                </span>
                {" / "}
                {formatBillionVnd(item.planBillion)}
              </span>
              <StatusBadge tone={badgeTone} className="tabular-nums">
                {formatDecimal(percent)}%
              </StatusBadge>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
