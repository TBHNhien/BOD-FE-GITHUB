"use client";

import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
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
    {notes.map((note, index) => (
      <p key={index} className="text-muted-foreground mt-1 text-xs tabular-nums">
        {note}
      </p>
    ))}
  </div>
);

const MeterRow = ({
  label,
  percent,
  barClassName,
}: {
  label: string;
  percent: number;
  barClassName: string;
}) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <span className="text-muted-foreground font-medium">{label}</span>
      <span className="text-foreground font-semibold tabular-nums">{formatDecimal(percent)}%</span>
    </div>
    <svg viewBox="0 0 100 8" preserveAspectRatio="none" className="h-2 w-full rounded-full">
      <rect width="100" height="8" rx="4" className="fill-muted" />
      <rect
        width={Math.min(100, Math.max(0, percent))}
        height="8"
        rx="4"
        className={barClassName}
      />
    </svg>
  </div>
);

export const ProjectFinanceTab = ({ project }: { project: ProjectRecord }) => {
  const t = useTranslations("projects.financeSummary");
  const metrics = computeProjectMetrics(project);

  return (
    <div className="space-y-4">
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <FinanceStatCard
          label={t("resources")}
          value={t("resourcesValue", { headcount: project.headcount })}
          notes={[
            t("resourcesNote", {
              manMonths: formatDecimal(project.manMonths),
              cost: formatDecimal(metrics.costPerManMonthMillion),
            }),
          ]}
        />

        <div className="border-border bg-card space-y-3.5 rounded-2xl border p-5 shadow-2xs lg:col-span-2">
          <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
            {t("burnTitle")}
          </h3>
          <MeterRow
            label={t("burnProgress")}
            percent={project.progress}
            barClassName="fill-primary"
          />
          <MeterRow
            label={t("burnCost")}
            percent={metrics.costUsedPercent}
            barClassName={metrics.isCostOverrun ? "fill-warning" : "fill-success"}
          />
          <p
            className={cn(
              "flex items-start gap-2 text-xs font-medium",
              metrics.isCostOverrun ? "text-warning" : "text-success",
            )}
          >
            {metrics.isCostOverrun ? (
              <AlertTriangle className="mt-px size-4 shrink-0" />
            ) : (
              <CheckCircle2 className="mt-px size-4 shrink-0" />
            )}
            {metrics.isCostOverrun
              ? t("burnWarning", {
                  cost: formatDecimal(metrics.costUsedPercent),
                  progress: project.progress,
                })
              : t("burnOk")}
          </p>
        </div>
      </div>
    </div>
  );
};
