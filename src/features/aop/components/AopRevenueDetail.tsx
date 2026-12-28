"use client";

import { Package, TrendingUp, NotebookPen } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { AopMonth, AopPrice } from "../types/aop.type";
import { summarizeMonth } from "../utils/aop.utils";

export const AopRevenueDetail = ({ month, prices }: { month: AopMonth; prices: AopPrice[] }) => {
  const t = useTranslations("aop");
  const summary = summarizeMonth(month);
  return (
    <SectionCard
      mock
      highlightMock={false}
      title={t("revenueDetail")}
      titleIcon={TrendingUp}
      className="@container h-full"
    >
      {month.revenues.length === 0 && (
        <p className="text-muted-foreground py-6 text-center text-sm">{t("noRevenue")}</p>
      )}
      <ul className="divide-border divide-y">
        {month.revenues.map((row) => {
          const price = prices.find((item) => item.id === row.priceId);
          return (
            <li key={row.id} className="space-y-4 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="inline-flex min-w-0 items-start gap-2 text-sm font-semibold wrap-break-word">
                  <Package aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  {price?.name ?? row.priceId}
                </p>
                <p className="text-sm font-semibold tabular-nums">
                  {formatVndCurrency(row.quantity * Number(row.unitPrice || 0))}
                </p>
              </div>
              <dl className="grid grid-cols-1 gap-4 @min-[18rem]:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground text-xs">{t("quantity")}</dt>
                  <dd className="mt-1 text-sm font-semibold tabular-nums">
                    {formatNumber(row.quantity)} {price?.unit}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">{t("unitPrice")}</dt>
                  <dd className="mt-1 text-sm font-semibold tabular-nums">
                    {formatVndCurrency(Number(row.unitPrice || 0))}
                  </dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
      {summary.revenueEntered && (
        <div className="border-border mt-4 flex flex-wrap justify-between gap-3 border-t pt-4 text-sm font-semibold">
          <span>{t("revenue")}</span>
          <span className="tabular-nums">{formatVndCurrency(summary.revenue)}</span>
        </div>
      )}
    </SectionCard>
  );
};

export const AopMonthNotes = ({ month }: { month: AopMonth }) => {
  const t = useTranslations("aop");
  return (
    <SectionCard
      mock
      highlightMock={false}
      title={t("monthNotes")}
      titleIcon={NotebookPen}
      className="h-full"
    >
      <p className="text-sm wrap-break-word whitespace-pre-line">
        {month.note || t("noMonthNotes")}
      </p>
    </SectionCard>
  );
};
