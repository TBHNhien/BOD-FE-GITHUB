"use client";

import { CheckCircle2, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { ProjectRecord } from "../types/project.type";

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
    <div className="border-border bg-card divide-border divide-y rounded-2xl border px-6 py-2 shadow-2xs">
      {milestones.map((ms) => (
        <div key={ms.id} className="flex items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            {ms.done ? (
              <CheckCircle2 className="text-success size-5 shrink-0" />
            ) : (
              <Clock className="text-warning size-5 shrink-0" />
            )}
            <div>
              <p className="text-foreground text-sm font-semibold">{ms.title}</p>
              <p className="text-muted-foreground text-xs tabular-nums">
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
