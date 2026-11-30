"use client";

import {
  ChartColumn,
  FolderKanban,
  Layers,
  Package,
  Percent,
  Target,
  TrendingUp,
  TriangleAlert,
  UserCheck,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  formatBillionVnd,
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { ExecutiveExtraData } from "../../types/executive.type";
import { HeroKpi } from "./HeroKpi";

interface ExecutiveHeroRowProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  extra: ExecutiveExtraData;
}

const signedCount = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatNumber(Math.abs(value))}`;

/** Nền hero (theo ảnh sếp): các lớp đồi/sóng chồng nhau, chỉ dùng token + độ trong suốt. Thuần trang trí. */
const HeroWaves = () => (
  <svg
    viewBox="0 0 300 300"
    preserveAspectRatio="none"
    aria-hidden
    className="pointer-events-none absolute inset-0 size-full"
  >
    <path
      d="M0 150 C70 110 130 190 200 150 S270 120 300 140 V300 H0 Z"
      className="fill-primary-foreground/10"
    />
    <path
      d="M0 195 C60 160 120 235 190 200 S265 165 300 185 V300 H0 Z"
      className="fill-foreground/10"
    />
    <path
      d="M0 240 C70 215 140 265 210 238 S275 220 300 232 V300 H0 Z"
      className="fill-foreground/15"
    />
  </svg>
);

/** Biểu tượng cột tăng dần + mũi tên đi lên (trang trí). */
const HeroGrowthIcon = () => (
  <svg viewBox="0 0 96 80" aria-hidden className="text-primary-foreground w-24">
    <g className="fill-current opacity-90">
      <rect x="8" y="52" width="14" height="24" rx="3" />
      <rect x="30" y="40" width="14" height="36" rx="3" />
      <rect x="52" y="28" width="14" height="48" rx="3" />
      <rect x="74" y="16" width="14" height="60" rx="3" />
    </g>
    <polyline
      points="6,38 30,24 46,32 82,6"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polygon points="90,2 74,4 86,16" fill="currentColor" />
  </svg>
);

/** Hàng đầu 1.1: thẻ "Hiệu quả tổng thể" + 4 KPI tài chính + 6 KPI vận hành (theo ảnh 1-TQ). */
export const ExecutiveHeroRow = ({ overview, portfolio, extra }: ExecutiveHeroRowProps) => {
  const t = useTranslations("overview.executive");
  const { financialPerformance: finance, profitMargin, periodInfo } = overview;
  const { projectsKpi, saasProductsKpi } = overview;
  const { summary } = portfolio;

  const attentionCount = summary.atRiskCount + summary.delayedCount;
  const vsPrevious = t("kpi.vsPrevious");
  const marginSign = profitMargin.exceedTargetPoints >= 0 ? "+" : "−";
  const marginDelta = `${marginSign}${formatDecimal(Math.abs(profitMargin.exceedTargetPoints))} ${t("kpi.pointsUnit")}`;

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      <section className="bg-primary text-primary-foreground relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-6 shadow-2xs xl:col-span-3">
        <HeroWaves />
        <div className="relative">
          <h2 className="text-lg leading-snug font-bold tracking-tight">{t("hero.title")}</h2>
          <p className="text-primary-foreground/85 mt-0.5 text-sm font-medium">
            ({periodInfo.displayText})
          </p>
        </div>
        <div className="relative flex justify-center pb-2">
          <HeroGrowthIcon />
        </div>
      </section>

      <div className="space-y-4 xl:col-span-9">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <HeroKpi
            large
            label={t("kpi.revenue")}
            value={formatVndCurrency(finance.revenue)}
            icon={<Target className="size-4" />}
            delta={`${formatSignedPercent(finance.revenueGrowthPercent)} ${vsPrevious}`}
            deltaValue={finance.revenueGrowthPercent}
          />
          <HeroKpi
            large
            label={t("kpi.cost")}
            value={formatVndCurrency(finance.cost)}
            icon={<Layers className="size-4" />}
            hint={t("kpi.costRatio", { value: `${formatDecimal(finance.costRatioPercent)}%` })}
          />
          <HeroKpi
            large
            label={t("kpi.profit")}
            value={formatVndCurrency(finance.pnl)}
            icon={<ChartColumn className="size-4" />}
            delta={`${formatSignedPercent(finance.pnlGrowthPercent)} ${vsPrevious}`}
            deltaValue={finance.pnlGrowthPercent}
          />
          <HeroKpi
            large
            label={t("kpi.margin")}
            value={`${formatDecimal(profitMargin.netMarginPercent)}%`}
            icon={<Percent className="size-4" />}
            delta={marginDelta}
            deltaValue={profitMargin.exceedTargetPoints}
            hint={t("kpi.marginTarget", {
              value: `${formatDecimal(profitMargin.annualTargetMarginPercent)}%`,
            })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          <HeroKpi
            label={t("kpi.projects")}
            value={formatNumber(projectsKpi.activeCount)}
            icon={<FolderKanban className="size-4" />}
            delta={signedCount(projectsKpi.addedComparedToLastPeriod)}
            deltaValue={projectsKpi.addedComparedToLastPeriod}
          />
          <HeroKpi
            label={t("kpi.saas")}
            value={formatNumber(saasProductsKpi.totalCount)}
            icon={<Package className="size-4" />}
            delta={formatSignedPercent(saasProductsKpi.growthPercent)}
            deltaValue={saasProductsKpi.growthPercent}
          />
          <HeroKpi
            mock
            label={t("kpi.customers")}
            value={formatNumber(extra.customers.value)}
            icon={<Users className="size-4" />}
            delta={formatSignedPercent(extra.customers.deltaPercent)}
            deltaValue={extra.customers.deltaPercent}
          />
          <HeroKpi
            mock
            label={t("kpi.headcount")}
            value={formatNumber(extra.headcount.value)}
            icon={<UserCheck className="size-4" />}
            delta={formatSignedPercent(extra.headcount.deltaPercent)}
            deltaValue={extra.headcount.deltaPercent}
          />
          <HeroKpi
            mock
            label={t("kpi.pipeline")}
            value={formatBillionVnd(extra.pipelineBillion.value)}
            icon={<TrendingUp className="size-4" />}
            delta={formatSignedPercent(extra.pipelineBillion.deltaPercent)}
            deltaValue={extra.pipelineBillion.deltaPercent}
          />
          <HeroKpi
            label={t("kpi.risks")}
            value={formatNumber(attentionCount)}
            icon={<TriangleAlert className="size-4" />}
            hint={t("kpi.risksHint", { count: summary.highRiskCount })}
          />
        </div>
      </div>
    </div>
  );
};
