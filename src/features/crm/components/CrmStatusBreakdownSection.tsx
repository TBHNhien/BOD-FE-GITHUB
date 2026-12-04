"use client";

import { Building2, Layers, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { resolveStatusBreakdownColor } from "../constants/crm.constants";
import type {
  CrmOpportunityStageCountItem,
  CrmStatusBreakdownData,
  CrmStatusCountItem,
} from "../types/crm.type";

interface CrmStatusBreakdownSectionProps {
  data: CrmStatusBreakdownData;
}

const StatusDonutCard = ({
  title,
  titleIcon: TitleIcon,
  total,
  items,
  bucket,
  valueFormatter,
}: {
  title: string;
  titleIcon: typeof UserPlus;
  total: number;
  items: readonly (CrmStatusCountItem | CrmOpportunityStageCountItem)[];
  bucket: "leads" | "opportunities" | "customers";
  valueFormatter?: (item: CrmStatusCountItem | CrmOpportunityStageCountItem) => string;
}) => {
  const t = useTranslations("crm");
  const hasData = total > 0;

  return (
    <SectionCard title={title} titleIcon={TitleIcon} className="h-full">
      {!hasData ? (
        <p className="text-muted-foreground text-xs">{t("overview.statusBreakdown.empty")}</p>
      ) : (
        <div className="@container">
          <div className="flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-6">
            <div className="w-2/5 max-w-40 min-w-28 shrink">
              <DonutChart
                fluid
                size={160}
                thickness={32}
                showPercent
                ariaLabel={title}
                segments={items.map((item) => ({
                  label: item.label,
                  value: item.count,
                  color: resolveStatusBreakdownColor(bucket, item.status),
                }))}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                      {formatNumber(total)}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t("overview.statusBreakdown.totalLabel")}
                    </span>
                  </>
                }
              />
            </div>
            <DonutLegend
              items={items.map((item) => ({
                key: item.status,
                label: `${item.label} (${formatNumber(item.count)})`,
                color: resolveStatusBreakdownColor(bucket, item.status),
                value:
                  valueFormatter?.(item) ??
                  (`totalValue` in item && typeof item.totalValue === "number"
                    ? formatVndCurrency(item.totalValue)
                    : null),
                share: `${item.percentage}%`,
              }))}
            />
          </div>
        </div>
      )}
    </SectionCard>
  );
};

export const CrmStatusBreakdownSection = ({ data }: CrmStatusBreakdownSectionProps) => {
  const t = useTranslations("crm");

  return (
    <section
      aria-label={t("overview.statusBreakdown.title")}
      className="grid grid-cols-1 gap-4 xl:grid-cols-3"
    >
      <StatusDonutCard
        title={t("overview.statusBreakdown.leads")}
        titleIcon={UserPlus}
        total={data.leads.total}
        items={data.leads.items}
        bucket="leads"
      />
      <StatusDonutCard
        title={t("overview.statusBreakdown.opportunities")}
        titleIcon={Layers}
        total={data.opportunities.total}
        items={data.opportunities.items}
        bucket="opportunities"
        valueFormatter={(item) =>
          "totalValue" in item ? formatVndCurrency(item.totalValue) : formatNumber(item.count)
        }
      />
      <StatusDonutCard
        title={t("overview.statusBreakdown.customers")}
        titleIcon={Building2}
        total={data.customers.total}
        items={data.customers.items}
        bucket="customers"
      />
    </section>
  );
};
