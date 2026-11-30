"use client";

import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import type { GeneralMockData } from "../../types/general.type";
import { GeneralTrendChart } from "./GeneralTrendChart";

interface GeneralTrendCardProps {
  trend: GeneralMockData["trend"];
  className?: string;
}

/** Một biểu đồ hai trục (khách hàng lũy kế, dự án mới, MRR) theo ảnh 1.5; toàn bộ là dữ liệu mẫu. */
export const GeneralTrendCard = ({ trend, className }: GeneralTrendCardProps) => {
  const t = useTranslations("overview.general.trend");

  const legend = [
    { label: t("customers"), color: "var(--chart-1)" },
    { label: t("newProjects"), color: "var(--chart-3)" },
    { label: t("saasRevenue"), color: "var(--primary)" },
  ];

  return (
    <SectionCard mock title={t("title")} className={className}>
      <div className="text-muted-foreground mb-2 flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
        {legend.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-xs" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
      </div>
      <GeneralTrendChart
        points={trend}
        mrrAxisLabel={t("mrrAxis")}
        countAxisLabel={t("countAxis")}
        ariaLabel={t("aria")}
      />
    </SectionCard>
  );
};
