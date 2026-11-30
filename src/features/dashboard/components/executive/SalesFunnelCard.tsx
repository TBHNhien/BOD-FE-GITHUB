"use client";

import { useTranslations } from "next-intl";
import { FunnelChart, SectionCard } from "@/shared/components";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { FunnelSnapshot } from "../../types/executive.type";

interface SalesFunnelCardProps {
  funnel: FunnelSnapshot;
}

/** MOCK: CRM (Lead → Opty → Customer) chưa có trên BE. */
export const SalesFunnelCard = ({ funnel }: SalesFunnelCardProps) => {
  const t = useTranslations("overview.executive.funnel");

  const stats = [
    { label: t("leadToOpty"), value: `${formatDecimal(funnel.leadToOptyPercent)}%` },
    { label: t("optyToCustomer"), value: `${formatDecimal(funnel.optyToCustomerPercent)}%` },
    { label: t("pipelineValue"), value: formatBillionVnd(funnel.pipelineValueBillion) },
  ];

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <FunnelChart
          ariaLabel={t("title")}
          stages={[
            { label: t("lead"), value: funnel.lead, color: "var(--chart-1)" },
            { label: t("opty"), value: funnel.opty, color: "var(--chart-2)", labelTone: "dark" },
            {
              label: t("customer"),
              value: funnel.customer,
              color: "var(--chart-3)",
              labelTone: "dark",
            },
          ]}
        />
        <dl className="divide-border/70 w-full flex-1 divide-y">
          {stats.map((stat) => (
            <div key={stat.label} className="py-2.5 first:pt-0 last:pb-0">
              <dt className="text-muted-foreground text-xs font-medium">{stat.label}</dt>
              <dd className="text-foreground text-lg font-semibold tracking-tight tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </SectionCard>
  );
};
