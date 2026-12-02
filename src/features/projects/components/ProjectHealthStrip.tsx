"use client";

import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedBillionVnd } from "@/shared/utils/format.utils";
import { LIFECYCLE_TONE, SCHEDULE_TONE } from "../configs/project.columns";
import type { ProjectDetail } from "../types/project.type";
import {
  EM_DASH,
  getProjectScheduleState,
  readProjectFigures,
  type ProjectScheduleState,
} from "../utils/project.metrics";
import { formatProjectMoney } from "../utils/project.money";
import { ProjectHealthBar } from "./ProjectHealthBar";

const Fact = ({
  label,
  children,
  footnote,
}: {
  label: string;
  children: ReactNode;
  footnote?: ReactNode;
}) => (
  <div className="min-w-0 space-y-1 px-3 py-1 first:pl-0 last:pr-0 sm:px-5">
    <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
    <dd className="text-foreground text-base leading-snug font-semibold tracking-tight tabular-nums sm:text-lg">
      {children}
    </dd>
    {Boolean(footnote) && <dd className="text-xs font-medium tabular-nums">{footnote}</dd>}
  </div>
);

const SCHEDULE_TEXT: Record<ProjectScheduleState["kind"], string> = {
  done: "text-muted-foreground",
  unset: "text-muted-foreground",
  today: "text-warning",
  remaining: "text-muted-foreground",
  overdue: "text-destructive",
};

export const ProjectHealthStrip = ({ project }: { project: ProjectDetail }) => {
  const t = useTranslations("projects.health");
  const tSchedule = useTranslations("projects.schedule");
  const tStatus = useTranslations("projects.status");
  const figures = readProjectFigures(project);
  const schedule = getProjectScheduleState(project);
  const finance = project.latestFinance;
  const deadlineLabel = (() => {
    switch (schedule.kind) {
      case "done":
        return null;
      case "unset":
        return t("deadlineUnset");
      case "today":
        return t("deadlineToday");
      case "remaining":
        return t("deadlineRemaining", { days: schedule.days });
      case "overdue":
        return t("deadlineOverdue", { days: schedule.days });
    }
  })();
  const usageLabel = (() => {
    if (finance === null) return t("costUnknown");
    if (figures.budgetUsagePercent === null) return t("costUsageUnknown");
    return t("costUsed", { value: formatDecimal(figures.budgetUsagePercent) });
  })();

  return (
    <section className="border-border bg-card grid grid-cols-1 gap-5 rounded-2xl border px-5 py-4 shadow-2xs lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
          <span className="text-foreground font-semibold tabular-nums">
            {t("progress", { value: formatNumber(project.progressPercent) })}
          </span>
          <span
            className={cn(
              "font-medium tabular-nums",
              figures.isCostOverrun ? "text-warning" : "text-muted-foreground",
            )}
          >
            {usageLabel}
          </span>
        </div>
        <ProjectHealthBar
          size="md"
          progress={project.progressPercent}
          costUsedPercent={figures.budgetUsagePercent ?? 0}
          isCostOverrun={figures.isCostOverrun}
        />
        {figures.isCostOverrun &&
          figures.plannedPnlBillion !== null &&
          figures.forecastPnlBillion !== null && (
            <p className="text-warning flex items-start gap-1.5 text-xs font-medium">
              <AlertTriangle className="mt-px size-3.5 shrink-0" />
              {t("overrunWarning", {
                planned: formatSignedBillionVnd(figures.plannedPnlBillion),
                forecast: formatSignedBillionVnd(figures.forecastPnlBillion),
              })}
            </p>
          )}
      </div>

      <dl className="divide-border/70 border-border/70 grid grid-cols-2 divide-x border-t pt-4 lg:border-t-0 lg:pt-0">
        <Fact label={t("status")}>
          <StatusBadge tone={SCHEDULE_TONE[project.scheduleStatus]} className="whitespace-nowrap">
            {tSchedule(project.scheduleStatus)}
          </StatusBadge>
        </Fact>
        <Fact
          label={t("schedule")}
          footnote={
            deadlineLabel !== null && (
              <span className={SCHEDULE_TEXT[schedule.kind]}>{deadlineLabel}</span>
            )
          }
        >
          <StatusBadge tone={LIFECYCLE_TONE[project.status]} className="whitespace-nowrap">
            {tStatus(project.status)}
          </StatusBadge>
        </Fact>
      </dl>
      {(project.contract || (project.phaseCount ?? 0) > 0) && (
        <dl className="border-border/70 text-muted-foreground grid grid-cols-1 gap-1 border-t pt-3 text-xs sm:grid-cols-2">
          <div className="tabular-nums">
            {project.contract
              ? `${project.contract.contractNumber} · ${formatProjectMoney(project.contract.contractValue, project.contract.currency) ?? EM_DASH}`
              : t("noContract")}
          </div>
          <div className="tabular-nums sm:text-right">
            {t("phaseCounts", {
              total: project.phaseCount ?? 0,
              inProgress: project.inProgressPhaseCount ?? 0,
              accepted: project.acceptedPhaseCount ?? 0,
            })}
          </div>
        </dl>
      )}
    </section>
  );
};
