"use client";

import { CheckCircle2, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { ProjectRecord } from "../types/project.type";

export const ProjectFinanceTab = ({ project }: { project: ProjectRecord }) => {
  const t = useTranslations("projects.financeSummary");
  const pnl = Number((project.contractValue - project.costBudget).toFixed(1));
  const marginPercent = project.contractValue > 0 ? (pnl / project.contractValue) * 100 : 0;
  const costPerManMonth = project.manMonths > 0 ? project.costBudget / project.manMonths : 0;

  return (
    <div className="border-border bg-card grid grid-cols-1 gap-4 rounded-2xl border p-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="border-border/70 bg-muted/20 rounded-xl border p-4">
        <p className="text-muted-foreground text-xs">{t("revenue")}</p>
        <p className="text-foreground mt-1 text-2xl font-extrabold">
          {formatBillionVnd(project.contractValue)}
        </p>
      </div>
      <div className="border-border/70 bg-muted/20 rounded-xl border p-4">
        <p className="text-muted-foreground text-xs">{t("costBudget")}</p>
        <p className="text-foreground mt-1 text-2xl font-extrabold">
          {formatBillionVnd(project.costBudget)}
        </p>
      </div>
      <div className="border-border/70 bg-muted/20 rounded-xl border p-4">
        <p className="text-muted-foreground text-xs">{t("pnl")}</p>
        <p className="text-primary mt-1 text-2xl font-extrabold">{formatBillionVnd(pnl)}</p>
        <p className="mt-1 text-xs font-medium text-emerald-600">
          {t("margin", { value: formatDecimal(marginPercent) })}
        </p>
      </div>
      <div className="border-border/70 bg-muted/20 rounded-xl border p-4">
        <p className="text-muted-foreground text-xs">{t("effortRate")}</p>
        <p className="text-foreground mt-1 text-2xl font-extrabold">{project.manMonths} MM</p>
        <p className="text-muted-foreground mt-1 text-xs">
          {t("costPerManMonth", { value: formatDecimal(costPerManMonth * 1000) })}
        </p>
      </div>
    </div>
  );
};

export const ProjectMilestonesTab = ({ project }: { project: ProjectRecord }) => {
  const t = useTranslations("projects.milestonesSummary");

  const milestones = [
    {
      id: "m1",
      title: t("step1"),
      date: project.startDate,
      done: true,
    },
    {
      id: "m2",
      title: t("step2"),
      date: project.updatedAt,
      done: project.progress >= 50,
    },
    {
      id: "m3",
      title: t("step3"),
      date: project.endDate,
      done: project.progress === 100,
    },
  ];

  return (
    <div className="border-border bg-card space-y-3 rounded-2xl border p-6">
      {milestones.map((ms) => (
        <div
          key={ms.id}
          className="border-border/70 flex items-center justify-between gap-4 rounded-xl border p-4"
        >
          <div className="flex items-center gap-3">
            {ms.done ? (
              <CheckCircle2 className="text-primary size-5 shrink-0" />
            ) : (
              <Clock className="text-warning size-5 shrink-0" />
            )}
            <div>
              <p className="text-foreground text-sm font-semibold">{ms.title}</p>
              <p className="text-muted-foreground text-xs">
                {t("timelineLabel", { date: formatDisplayDate(ms.date) })}
              </p>
            </div>
          </div>
          <StatusBadge tone={ms.done ? "success" : "warning"}>
            {ms.done ? t("done") : t("inProgress")}
          </StatusBadge>
        </div>
      ))}
    </div>
  );
};
