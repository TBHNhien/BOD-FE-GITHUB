"use client";

import { CalendarClock } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard, StatusBadge, TruncatedText } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { AccountingPlannedExpenseSnapshot } from "../../types/executive.type";

interface AccountingPlannedExpenseCardProps {
  data: AccountingPlannedExpenseSnapshot;
  className?: string;
}

/** MOCK: các khoản dự chi sắp tới — BE chưa có module kế toán / dự chi. */
export const AccountingPlannedExpenseCard = ({
  data,
  className,
}: AccountingPlannedExpenseCardProps) => {
  const t = useTranslations("overview.executive.accounting.plannedExpense");

  return (
    <SectionCard mock titleIcon={CalendarClock} title={t("title")} className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-muted-foreground text-xs font-medium">{t("totalLabel")}</p>
          <p className="text-foreground mt-1 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
            {formatBillionVnd(data.totalBillion)}
          </p>
        </div>
        <span className="text-success text-xs font-bold tabular-nums">
          {t("approvedRatio", { value: data.approvedPercent })}
        </span>
      </div>

      <div className="mt-3">
        <ProgressBar value={data.approvedPercent} tone="success" ariaLabel={t("progressAria")} />
      </div>

      <ul className="divide-border mt-4 divide-y">
        {data.items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
          >
            <div className="min-w-0 flex-1">
              <TruncatedText
                text={t(`items.${item.key}`)}
                lines={1}
                className="text-foreground text-sm font-medium"
              />
              <span className="text-muted-foreground text-xs tabular-nums">{item.dueDate}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="text-foreground text-sm font-bold tabular-nums">
                {formatBillionVnd(item.amountBillion)}
              </span>
              <StatusBadge tone={item.status === "approved" ? "success" : "warning"}>
                {t(`status.${item.status}`)}
              </StatusBadge>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
