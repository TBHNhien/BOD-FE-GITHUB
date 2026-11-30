"use client";

import { useTranslations } from "next-intl";
import { ComboChart, SectionCard } from "@/shared/components";
import { formatSignedPercent } from "@/shared/utils/format.utils";
import type { GrowthSnapshot } from "../../types/executive.type";
import { SeriesLegend } from "./chart-parts";

interface GrowthCardProps {
  growth: GrowthSnapshot;
}

/** MOCK: chuỗi tăng trưởng dự án / SaaS / khách hàng theo tháng chưa có trên BE. */
export const GrowthCard = ({ growth }: GrowthCardProps) => {
  const t = useTranslations("overview.executive.growth");

  const yoy = [
    { label: t("projects"), value: growth.yoyProjectsPercent },
    { label: t("saas"), value: growth.yoySaasPercent },
    { label: t("customers"), value: growth.yoyCustomersPercent },
  ];

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_200px]">
        <div className="space-y-3">
          <ComboChart
            ariaLabel={t("title")}
            labels={growth.labels}
            lines={[
              { label: t("projects"), color: "var(--chart-1)", values: growth.projects },
              { label: t("saas"), color: "var(--chart-3)", values: growth.saas },
              { label: t("customers"), color: "var(--chart-2)", values: growth.customers },
            ]}
          />
          <SeriesLegend
            items={[
              { label: t("projects"), color: "var(--chart-1)", shape: "dot" },
              { label: t("saas"), color: "var(--chart-3)", shape: "dot" },
              { label: t("customers"), color: "var(--chart-2)", shape: "dot" },
            ]}
          />
        </div>
        <div className="border-border lg:border-l lg:pl-6">
          <p className="text-foreground text-sm font-semibold">{t("yoy")}</p>
          <dl className="divide-border/70 mt-3 divide-y">
            {yoy.map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground text-xs font-medium">{item.label}</dt>
                <dd className="text-success text-sm font-bold tabular-nums">
                  {formatSignedPercent(item.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </SectionCard>
  );
};
