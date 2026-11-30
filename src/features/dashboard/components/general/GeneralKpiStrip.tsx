"use client";

import type { ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Layers,
  Package,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import { cn } from "@/shared/utils/cn";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { GeneralMockData } from "../../types/general.type";

const signedCount = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatNumber(Math.abs(value))}`;

const signedDecimal = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatDecimal(Math.abs(value))}`;

interface KpiCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  delta?: string;
  deltaValue?: number;
  hint?: string;
  /** Ô nhấn (ô đầu): nền primary. */
  featured?: boolean;
  mock?: boolean;
}

/** Ô KPI dọc theo ảnh 1.5: icon → nhãn → số → delta, căn giữa. Màn riêng nên không dùng `KpiTile` ngang. */
const KpiCard = ({
  label,
  value,
  icon,
  delta,
  deltaValue = 0,
  hint,
  featured = false,
  mock = false,
}: KpiCardProps) => {
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;
  let surface = "border-border bg-card";
  if (featured) surface = "border-primary bg-primary text-primary-foreground";
  else if (mock) surface = "border-warning/60 bg-warning-soft/25 border-dashed";

  let deltaTone = deltaValue >= 0 ? "text-success" : "text-destructive";
  if (featured) deltaTone = "text-primary-foreground";

  return (
    <article
      data-mock={mock || undefined}
      className={cn(
        "flex flex-col items-center gap-1 rounded-2xl border px-3 py-4 text-center shadow-2xs",
        surface,
      )}
    >
      <span className={featured ? "text-primary-foreground" : "text-primary"}>{icon}</span>
      <p
        className={cn(
          "text-xs leading-snug font-medium",
          featured ? "text-primary-foreground/90" : "text-muted-foreground",
        )}
      >
        {label}
      </p>
      <p className="text-2xl font-bold tracking-[-0.025em] tabular-nums">{value}</p>
      {Boolean(delta) && (
        <p
          className={cn(
            "inline-flex items-center gap-1 text-xs font-semibold tabular-nums",
            deltaTone,
          )}
        >
          <TrendIcon className="size-3.5" />
          {delta}
        </p>
      )}
      {Boolean(hint) && (
        <p
          className={cn(
            "text-xs",
            featured ? "text-primary-foreground/90" : "text-muted-foreground",
          )}
        >
          {hint}
        </p>
      )}
    </article>
  );
};

interface GeneralKpiStripProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  mock: GeneralMockData;
}

/** 3 ô đầu lấy từ BE thật; 3 ô sau (khách hàng) là mock nên có viền đứt. */
export const GeneralKpiStrip = ({ overview, portfolio, mock }: GeneralKpiStripProps) => {
  const t = useTranslations("overview.general.kpi");
  const arrTotal = portfolio.saasProducts.reduce((sum, item) => sum + item.arr, 0);
  const { projectsKpi, saasProductsKpi } = overview;

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
      <KpiCard
        featured
        label={t("totalProjects")}
        value={formatNumber(portfolio.summary.totalProjectCount)}
        icon={<Layers className="size-6" />}
        delta={signedCount(projectsKpi.addedComparedToLastPeriod)}
        deltaValue={projectsKpi.addedComparedToLastPeriod}
      />
      <KpiCard
        label={t("inProgress")}
        value={formatNumber(projectsKpi.activeCount)}
        icon={<RefreshCw className="size-6" />}
        hint={t("inProgressHint", { count: projectsKpi.onScheduleCount })}
      />
      <KpiCard
        label={t("saasArr")}
        value={formatVndCurrency(arrTotal)}
        icon={<Package className="size-6" />}
        delta={formatSignedPercent(saasProductsKpi.growthPercent)}
        deltaValue={saasProductsKpi.growthPercent}
      />
      <KpiCard
        mock
        label={t("customers")}
        value={formatNumber(mock.customers.value)}
        icon={<Users className="size-6" />}
        delta={signedCount(mock.customers.delta)}
        deltaValue={mock.customers.delta}
      />
      <KpiCard
        mock
        label={t("retention")}
        value={`${formatDecimal(mock.retentionPercent.value)}%`}
        icon={<BadgeCheck className="size-6" />}
        delta={t("points", { value: signedDecimal(mock.retentionPercent.delta) })}
        deltaValue={mock.retentionPercent.delta}
      />
      <KpiCard
        mock
        label={t("satisfaction")}
        value={`${formatDecimal(mock.satisfactionScore.value)} / 5`}
        icon={<Star className="size-6" />}
        delta={signedDecimal(mock.satisfactionScore.delta)}
        deltaValue={mock.satisfactionScore.delta}
      />
    </div>
  );
};
