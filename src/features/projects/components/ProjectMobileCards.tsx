"use client";

import { Briefcase } from "lucide-react";
import { useTranslations } from "next-intl";
import { RowActionsMenu, StatusBadge, TruncatedText } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { SCHEDULE_TONE } from "../configs/project.columns";
import type { ProjectListItem } from "../types/project.type";
import { EM_DASH, industryLabel, readProjectFigures } from "../utils/project.metrics";

interface ProjectMobileCardsProps {
  items: ProjectListItem[];
  canUpdate: boolean;
  canDelete: boolean;
  onOpenDetail: (project: ProjectListItem) => void;
  onDelete: (project: ProjectListItem) => void;
}

export const ProjectMobileCards = ({
  items,
  canUpdate,
  canDelete,
  onOpenDetail,
  onDelete,
}: ProjectMobileCardsProps) => {
  const tSchedule = useTranslations("projects.schedule");
  const tStatus = useTranslations("projects.status");
  const tFields = useTranslations("projects.fields");

  return (
    <div className="space-y-3 md:hidden">
      {items.map((project) => {
        const figures = readProjectFigures(project);
        const revenue =
          figures.revenueBillion === null ? EM_DASH : formatBillionVnd(figures.revenueBillion);

        return (
          <div
            key={project.id}
            tabIndex={0}
            onClick={() => onOpenDetail(project)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpenDetail(project);
              }
            }}
            className="border-border bg-card hover:border-primary/35 focus-visible:border-primary cursor-pointer rounded-2xl border p-4 shadow-2xs transition-colors outline-none"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div className="bg-brand-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                  <Briefcase className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-primary font-mono text-xs font-semibold">{project.code}</div>
                  <h3 className="text-foreground text-base leading-snug font-semibold">
                    {project.name}
                  </h3>
                  <TruncatedText
                    text={industryLabel(project.industries)}
                    lines={1}
                    className="text-muted-foreground text-xs"
                  />
                </div>
              </div>
              <RowActionsMenu
                onEdit={() => onOpenDetail(project)}
                readOnly={!canUpdate}
                onDelete={canDelete ? () => onDelete(project) : undefined}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <StatusBadge
                tone={SCHEDULE_TONE[project.scheduleStatus]}
                className="whitespace-nowrap"
              >
                {tSchedule(project.scheduleStatus)}
              </StatusBadge>
              <span className="text-muted-foreground text-xs">{tStatus(project.status)}</span>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted-foreground text-xs">{tFields("pmShort")}</dt>
                <dd className="text-foreground font-medium">{project.managerName || EM_DASH}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{tFields("revenueShort")}</dt>
                <dd className="text-foreground font-semibold tabular-nums">{revenue}</dd>
              </div>
            </dl>
          </div>
        );
      })}
    </div>
  );
};
