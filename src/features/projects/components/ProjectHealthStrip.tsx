"use client";

import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatSignedBillionVnd } from "@/shared/utils/format.utils";
import { PROJECT_STATUS_TONE } from "../configs/project.columns";
import type { ProjectRecord } from "../types/project.type";
import {
  computeProjectMetrics,
  getPnlToneClass,
  getProjectScheduleState,
  type ProjectScheduleState,
} from "../utils/project.metrics";
import { ProjectHealthBar } from "./ProjectHealthBar";

const Fact = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="min-w-0 space-y-1 px-3 py-1 first:pl-0 last:pr-0 sm:px-5">
    <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
    <dd className="text-foreground text-base leading-snug font-semibold tracking-tight tabular-nums sm:text-lg">
      {children}
    </dd>
  </div>
);

const SCHEDULE_TONE: Record<ProjectScheduleState["kind"], string> = {
  done: "text-muted-foreground",
  remaining: "text-foreground",
  overdue: "text-destructive",
};

export const ProjectHealthStrip = ({ project }: { project: ProjectRecord }) => {
  const t = useTranslations("projects.health");
  const tStatus = useTranslations("projects.status");
  const metrics = computeProjectMetrics(project);
  const schedule = getProjectScheduleState(project);

  const scheduleLabel =
    schedule.kind === "done" ? t("done") : t(schedule.kind, { days: schedule.days });

  return (
    <section className="border-border bg-card grid grid-cols-1 gap-5 rounded-2xl border px-5 py-4 shadow-2xs lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
          <span className="text-foreground font-semibold tabular-nums">
            {t("progress", { value: project.progress })}
          </span>
          <span
            className={cn(
              "font-medium tabular-nums",
              metrics.isCostOverrun ? "text-warning" : "text-muted-foreground",
            )}
          >
            {t("costUsed", { value: formatDecimal(metrics.costUsedPercent) })}
          </span>
        </div>
        <ProjectHealthBar
          size="md"
          progress={project.progress}
          costUsedPercent={metrics.costUsedPercent}
          isCostOverrun={metrics.isCostOverrun}
        />
        {metrics.isCostOverrun && (
          <p className="text-warning flex items-start gap-1.5 text-xs font-medium">
            <AlertTriangle className="mt-px size-3.5 shrink-0" />
            {t("overrunWarning", {
              planned: formatSignedBillionVnd(metrics.plannedPnl),
              forecast: formatSignedBillionVnd(metrics.forecastPnl),
            })}
          </p>
        )}
      </div>

      <dl className="divide-border/70 border-border/70 grid grid-cols-3 divide-x border-t pt-4 lg:border-t-0 lg:pt-0">
        <Fact label={t("status")}>
          <StatusBadge tone={PROJECT_STATUS_TONE[project.status]} className="whitespace-nowrap">
            {tStatus(project.status)}
          </StatusBadge>
        </Fact>
        <Fact label={t("pnlForecast")}>
          <span className={getPnlToneClass(metrics.forecastPnl)}>
            {formatSignedBillionVnd(metrics.forecastPnl)}
          </span>
        </Fact>
        <Fact label={t("schedule")}>
          <span className={SCHEDULE_TONE[schedule.kind]}>{scheduleLabel}</span>
        </Fact>
      </dl>
    </section>
  );
};
