"use client";

import { CalendarClock, Clock, FileText, Layers, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { ReceivablesSnapshot } from "../../types/executive.type";

/** MOCK: tình hình thu tiền (đã thu / sắp thu / còn phải thu) chưa có trên BE. */
export const CashCollectionCard = ({
  receivables,
  className,
}: {
  receivables: ReceivablesSnapshot;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.cashflow");
  const sum =
    receivables.collectedBillion + receivables.upcomingBillion + receivables.overdueBillion;
  const pct = (value: number) => (sum > 0 ? Math.round((value / sum) * 100) : 0);

  const tiles = [
    {
      key: "collected",
      icon: Layers,
      tone: "border-success/50 bg-success-soft text-success",
      label: t("collected"),
      hint: undefined,
      value: receivables.collectedBillion,
    },
    {
      key: "upcoming",
      icon: CalendarClock,
      tone: "border-chart-4/50 bg-chart-4/10 text-chart-4",
      label: t("upcoming"),
      hint: t("upcomingHint"),
      value: receivables.upcomingBillion,
    },
    {
      key: "overdue",
      icon: Clock,
      tone: "border-muted-foreground/40 bg-muted text-muted-foreground",
      label: t("overdue"),
      hint: t("overdueHint"),
      value: receivables.overdueBillion,
    },
  ];

  return (
    <SectionCard mock titleIcon={RefreshCw} title={t("title")} className={className}>
      <div className="@container">
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 @min-[26rem]:gap-3">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <li
                key={tile.key}
                className={`rounded-2xl border px-2 py-2.5 text-center @min-[26rem]:px-3 @min-[26rem]:py-3 ${tile.tone}`}
              >
                <span className="inline-flex flex-col items-center gap-0.5 text-xs leading-snug font-bold @min-[26rem]:flex-row @min-[26rem]:gap-1.5">
                  <Icon className="size-4 shrink-0" />
                  <span>{tile.label}</span>
                </span>
                {tile.hint && (
                  <span className="text-muted-foreground block text-xs whitespace-nowrap">
                    {tile.hint}
                  </span>
                )}
                <span className="text-foreground mt-1 block text-lg font-bold tracking-tight whitespace-nowrap tabular-nums">
                  {formatBillionVnd(tile.value)}
                </span>
                <span className="text-muted-foreground block text-xs tabular-nums">
                  ({pct(tile.value)}%)
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="text-muted-foreground mt-4 flex items-center justify-center gap-2 text-sm">
        <FileText className="text-success size-5" />
        {t("totalContract")}:
        <span className="text-success text-lg font-bold tabular-nums">
          {formatBillionVnd(receivables.totalContractBillion)}
        </span>
      </p>
    </SectionCard>
  );
};
