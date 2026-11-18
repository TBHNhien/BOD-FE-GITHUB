"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import type { ProjectRecord } from "../types/project.type";
import { computeProjectMetrics, getPnlToneClass } from "../utils/project.metrics";

interface FinanceStatCardProps {
  label: string;
  value: string;
  notes?: ReactNode[];
  isHero?: boolean;
  valueClassName?: string;
}

const FinanceStatCard = ({
  label,
  value,
  notes = [],
  isHero,
  valueClassName,
}: FinanceStatCardProps) => (
  <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
    <p className="text-muted-foreground text-xs font-medium">{label}</p>
    <p
      className={cn(
        "text-foreground mt-1.5 leading-tight tabular-nums",
        isHero
          ? "text-3xl font-extrabold tracking-[-0.03em]"
          : "text-2xl font-bold tracking-[-0.025em]",
        valueClassName,
      )}
    >
      {value}
    </p>
    <div className="mt-2 space-y-1">
      {notes.map((note, index) => (
        <p key={index} className="text-muted-foreground text-xs tabular-nums">
          {note}
        </p>
      ))}
    </div>
  </div>
);

export const ProjectFinanceTab = ({ project }: { project: ProjectRecord }) => {
  const t = useTranslations("projects.financeSummary");
  const metrics = computeProjectMetrics(project);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <FinanceStatCard
        label={t("revenue")}
        value={formatBillionVnd(project.contractValue)}
        notes={[t("revenueNote")]}
      />
      <FinanceStatCard
        label={t("cost")}
        value={formatBillionVnd(project.costBudget)}
        notes={[
          t("costActualNote", {
            value: formatBillionVnd(project.actualCost),
            percent: formatDecimal(metrics.costUsedPercent),
          }),
          t("costPerManMonth", { value: formatDecimal(metrics.costPerManMonthMillion) }),
        ]}
      />
      <FinanceStatCard
        label={t("timeline")}
        value={t("timelineValue", { months: formatDecimal(metrics.durationMonths) })}
        notes={[
          t("timelineRange", {
            from: formatDisplayDate(project.startDate),
            to: formatDisplayDate(project.endDate),
          }),
          t("effortNote", {
            headcount: project.headcount,
            manMonths: formatDecimal(project.manMonths),
          }),
        ]}
      />
      <FinanceStatCard
        isHero
        label={t("pnl")}
        value={formatSignedBillionVnd(metrics.plannedPnl)}
        valueClassName={metrics.plannedPnl < 0 ? "text-destructive" : "text-primary"}
        notes={[
          t("margin", { value: formatDecimal(metrics.plannedMarginPercent) }),
          <span
            key="forecast"
            className={cn("font-semibold", getPnlToneClass(metrics.forecastPnl))}
          >
            {t("pnlForecast", { value: formatSignedBillionVnd(metrics.forecastPnl) })}
          </span>,
        ]}
      />
    </div>
  );
};
