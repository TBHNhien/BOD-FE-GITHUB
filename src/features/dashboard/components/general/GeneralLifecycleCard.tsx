"use client";

import { useTranslations } from "next-intl";
import { FunnelChart, SectionCard } from "@/shared/components";
import { formatDecimal } from "@/shared/utils/format.utils";
import type { GeneralMockData } from "../../types/general.type";

const STAGE_COLORS = [
  "var(--chart-1)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-3)",
  "var(--primary)",
] as const;

interface GeneralLifecycleCardProps {
  lifecycle: GeneralMockData["lifecycle"];
  rates: GeneralMockData["conversionRates"];
  className?: string;
}

export const GeneralLifecycleCard = ({
  lifecycle,
  rates,
  className,
}: GeneralLifecycleCardProps) => {
  const t = useTranslations("overview.general.lifecycle");

  const rateRows = [
    { key: "leadToOpty", value: rates.leadToOpty },
    { key: "optyToCustomer", value: rates.optyToCustomer },
    { key: "retention", value: rates.retention },
    { key: "expansion", value: rates.expansion },
  ] as const;

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
        <FunnelChart
          ariaLabel={t("aria")}
          stages={lifecycle.map((stage, i) => ({
            label: t(stage.code),
            value: stage.count,
            color: STAGE_COLORS[i % STAGE_COLORS.length],
          }))}
        />
        <div className="w-full min-w-0 flex-1">
          <p className="text-muted-foreground text-xs font-semibold">{t("ratesTitle")}</p>
          <ul className="divide-border/70 mt-2 divide-y">
            {rateRows.map((row) => (
              <li key={row.key} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="text-foreground">{t(row.key)}</span>
                <span className="text-success font-bold tabular-nums">
                  {formatDecimal(row.value)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
