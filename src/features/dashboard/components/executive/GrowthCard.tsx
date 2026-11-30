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
      <div className="@container grid grid-cols-1 gap-5 @2xl:grid-cols-[1fr_200px] @2xl:gap-6">
        <div className="min-w-0 space-y-3">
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
        <div className="border-border border-t pt-4 @2xl:border-t-0 @2xl:border-l @2xl:pt-0 @2xl:pl-6">
          <p className="text-foreground text-sm font-semibold">{t("yoy")}</p>
          <dl className="divide-border/70 mt-3 grid grid-cols-3 gap-3 @2xl:block @2xl:divide-y">
            {yoy.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-0.5 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:py-2.5"
              >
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
