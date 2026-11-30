"use client";

import { Coins, Repeat, UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatNumber, formatSignedPercent, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ExecutivePortfolioData } from "../../types/dashboard.type";
import type { SaasMrrSnapshot } from "../../types/executive.type";
import { SeriesLegend } from "./chart-parts";
import { MiniStatRow } from "./MiniStatRow";
import { MrrGrowthChart } from "./MrrGrowthChart";

interface SaasMrrCardProps {
  products: ExecutivePortfolioData["saasProducts"];
  mrr: SaasMrrSnapshot;
}

/**
 * MOCK (trộn): ARR tổng THẬT từ `/dashboard/executive/portfolio`, MRR = ARR ÷ 12 (ước tính ở FE);
 * chuỗi MRR theo tháng, tăng trưởng MoM và số KH SaaS BE chưa trả nên lấy từ mock → cả khối đánh dấu mock.
 */
export const SaasMrrCard = ({ products, mrr }: SaasMrrCardProps) => {
  const t = useTranslations("overview.executive.saas");
  const totalArr = products.reduce((sum, product) => sum + product.arr, 0);

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} viewAllHref={PATHS.PRODUCTS.ROOT}>
      <div className="space-y-4">
        <MiniStatRow
          items={[
            {
              label: t("mrr"),
              value: formatVndCurrency(totalArr / 12),
              icon: <Coins />,
              delta: formatSignedPercent(mrr.mrrDeltaPercent),
              deltaValue: mrr.mrrDeltaPercent,
            },
            {
              label: t("arr"),
              value: formatVndCurrency(totalArr),
              icon: <Repeat />,
              delta: formatSignedPercent(mrr.arrDeltaPercent),
              deltaValue: mrr.arrDeltaPercent,
            },
            {
              label: t("customers"),
              value: formatNumber(mrr.customers),
              icon: <UsersRound />,
              delta: `+${formatNumber(mrr.customersDelta)}`,
              deltaValue: mrr.customersDelta,
            },
          ]}
        />
        <MrrGrowthChart
          ariaLabel={t("title")}
          labels={mrr.labels}
          barValues={mrr.mrrBillion}
          barColor="var(--chart-1)"
          lineValues={mrr.momPercent}
          lineColor="var(--chart-2)"
        />
        <SeriesLegend
          items={[
            { label: t("mrrSeries"), color: "var(--chart-1)" },
            { label: t("momSeries"), color: "var(--chart-2)", shape: "dot" },
          ]}
        />
      </div>
    </SectionCard>
  );
};
