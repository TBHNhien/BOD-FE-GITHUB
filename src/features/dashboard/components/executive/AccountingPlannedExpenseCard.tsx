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

/** Các khoản dự chi trong kỳ — nối từ tab Dự chi trong Nhập số liệu. */
export const AccountingPlannedExpenseCard = ({
  data,
  className,
}: AccountingPlannedExpenseCardProps) => {
  const t = useTranslations("overview.executive.accounting.plannedExpense");
  const hasData = data.totalBillion !== null;

  return (
    <SectionCard
      mock={data.dataStatus !== "actual"}
      titleIcon={CalendarClock}
      title={t("title")}
      className={className}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-muted-foreground text-xs font-medium">{t("totalLabel")}</p>
          <p className="text-foreground mt-1 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
            {hasData ? formatBillionVnd(data.totalBillion) : "—"}
          </p>
        </div>
        <span className="text-success text-xs font-bold tabular-nums">
          {data.approvedPercent !== null
            ? t("approvedRatio", { value: data.approvedPercent })
            : "—"}
        </span>
      </div>

      <div className="mt-3">
        <ProgressBar
          value={data.approvedPercent ?? 0}
          tone="success"
          ariaLabel={t("progressAria")}
        />
      </div>

      {data.items.length === 0 ? (
        <p className="text-muted-foreground mt-4 text-xs">{t("empty")}</p>
      ) : (
        <ul className="divide-border mt-4 divide-y">
          {data.items.map((item) => {
            const label = item.title ?? (item.key ? t(`items.${item.key}`) : "—");
            return (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <TruncatedText
                    text={label}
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
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
};
