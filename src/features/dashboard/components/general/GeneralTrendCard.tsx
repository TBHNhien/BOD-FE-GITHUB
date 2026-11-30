"use client";

import { useTranslations } from "next-intl";
import { ComboChart, SectionCard } from "@/shared/components";
import type { GeneralMockData } from "../../types/general.type";

interface GeneralTrendCardProps {
  trend: GeneralMockData["trend"];
  className?: string;
}

const Legend = ({ items }: { items: readonly { label: string; color: string }[] }) => (
  <div className="text-muted-foreground mb-2 flex flex-wrap items-center gap-4 text-xs font-medium">
    {items.map((item) => (
      <span key={item.label} className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-xs" style={{ backgroundColor: item.color }} />
        {item.label}
      </span>
    ))}
  </div>
);

/** Khách hàng (~56) và dự án/doanh thu SaaS (~1–5) lệch cỡ → tách 2 biểu đồ trong cùng card. */
export const GeneralTrendCard = ({ trend, className }: GeneralTrendCardProps) => {
  const t = useTranslations("overview.general.trend");
  const labels = trend.map((p) => p.label);

  const customers = { label: t("customers"), color: "var(--chart-1)" };
  const newProjects = { label: t("newProjects"), color: "var(--chart-2)" };
  const saasRevenue = { label: t("saasRevenue"), color: "var(--chart-3)" };

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <Legend items={[customers]} />
      <ComboChart
        labels={labels}
        bars={[{ ...customers, values: trend.map((p) => p.customers) }]}
        height={170}
        ariaLabel={t("aria")}
      />
      <div className="border-border mt-4 border-t pt-4">
        <Legend items={[newProjects, saasRevenue]} />
        <ComboChart
          labels={labels}
          bars={[{ ...newProjects, values: trend.map((p) => p.newProjects) }]}
          lines={[{ ...saasRevenue, values: trend.map((p) => p.saasRevenueBillion) }]}
          height={170}
          ariaLabel={t("aria")}
        />
      </div>
    </SectionCard>
  );
};
