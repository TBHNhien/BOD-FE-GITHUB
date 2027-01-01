"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import type { ReactNode } from "react";
import { Briefcase } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  EntityLogo,
  resolveProjectDisplayLogoUrl,
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import { SCHEDULE_TONE } from "../configs/project.columns";
import type { ProjectListItem } from "../types/project.type";
import {
  EM_DASH,
  getPnlToneClass,
  industryLabel,
  readProjectFigures,
} from "../utils/project.metrics";
import { ProjectHealthBar } from "./ProjectHealthBar";

interface ProjectCardListProps {
  items: ProjectListItem[];
  canUpdate: boolean;
  canDelete: boolean;
  onOpenDetail: (project: ProjectListItem) => void;
  onDelete: (project: ProjectListItem) => void;
}

const ProjectMetric = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="min-w-0 space-y-0.5">
    <dt className="text-muted-foreground text-xs">{label}</dt>
    <dd className="text-foreground text-sm font-semibold tabular-nums">{children}</dd>
  </div>
);

export const ProjectCardList = ({
  items,
  canUpdate,
  canDelete,
  onOpenDetail,
  onDelete,
}: ProjectCardListProps) => {
  const tSchedule = useTranslations("projects.schedule");
  const tStatus = useTranslations("projects.status");
  const tFields = useTranslations("projects.fields");
  const tMeta = useTranslations("projects.listMeta");

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {items.map((project) => {
        const figures = readProjectFigures(project);
        const usage = figures.budgetUsagePercent;
        const industry = industryLabel(project.industries);
        const customerName = project.customer?.name?.trim() ?? "";
        const subtitle =
          customerName && industry !== EM_DASH
            ? `${customerName} · ${industry}`
            : customerName || industry;
        const endLabel = formatDisplayDate(
          project.plannedAcceptanceDate || project.plannedEndDate || "",
        );

        return (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpenDetail(project)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpenDetail(project);
              }
            }}
            className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex cursor-pointer flex-col gap-4 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <EntityLogo
                  src={resolveProjectDisplayLogoUrl({
                    projectId: project.id,
                    logoFileId: project.logoFileId,
                    customerPartnerId: project.customerPartnerId ?? project.customer?.id,
                    customerLogoFileId: project.customerLogoFileId,
                  })}
                  alt={project.name}
                  fallbackIcon={Briefcase}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-foreground text-base leading-snug font-bold">
                    {project.name}
                  </h3>
                  <TruncatedText
                    text={subtitle}
                    lines={1}
                    className="text-muted-foreground text-xs"
                  />
                </div>
              </div>
              <div
                className="flex shrink-0 items-center"
                onClick={(event) => event.stopPropagation()}
              >
                <RowActionsMenu
                  onEdit={() => onOpenDetail(project)}
                  readOnly={!canUpdate}
                  onDelete={canDelete ? () => onDelete(project) : undefined}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <StatusBadge
                tone={SCHEDULE_TONE[project.scheduleStatus]}
                className="whitespace-nowrap"
              >
                {tSchedule(project.scheduleStatus)}
              </StatusBadge>
              <span className="text-muted-foreground text-xs">{tStatus(project.status)}</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
                <span className="text-foreground font-semibold">{project.progressPercent}%</span>
                <span
                  className={cn(
                    figures.isCostOverrun ? "text-warning font-semibold" : "text-muted-foreground",
                  )}
                >
                  {tMeta("costShort", { value: Math.round(usage ?? 0) })}
                </span>
              </div>
              <ProjectHealthBar
                progress={project.progressPercent}
                costUsedPercent={usage ?? 0}
                isCostOverrun={figures.isCostOverrun}
              />
            </div>

            <dl className="border-border mt-auto grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-4">
              <ProjectMetric label={tFields("pmShort")}>
                <TruncatedText
                  text={
                    formatUserDisplayName({
                      fullName: project.managerName,
                      salutation: project.managerSalutation,
                    }) || EM_DASH
                  }
                  lines={2}
                />
              </ProjectMetric>
              <ProjectMetric label={tFields("revenueShort")}>
                <span className={cn(figures.revenueBillion === null && "text-muted-foreground")}>
                  {formatBillionVnd(figures.revenueBillion ?? 0)}
                </span>
                {figures.plannedPnlBillion !== null && (
                  <span
                    className={cn(
                      "block text-xs font-medium",
                      getPnlToneClass(figures.plannedPnlBillion),
                    )}
                  >
                    {tMeta("pnl", { value: formatSignedBillionVnd(figures.plannedPnlBillion) })}
                  </span>
                )}
              </ProjectMetric>
              <ProjectMetric label={tFields("resources")}>
                {tMeta("headcount", { value: project.headcount })}
                <span className="text-muted-foreground block text-xs font-normal">
                  {tMeta("manMonths", { value: formatDecimal(project.estimatedManMonths) })}
                </span>
              </ProjectMetric>
              <ProjectMetric label={tFields("timelineShort")}>
                {tMeta("duration", { value: formatDecimal(figures.durationMonths) })}
                <span className="text-muted-foreground flex flex-wrap gap-x-1 text-xs font-normal">
                  <span className="whitespace-nowrap">
                    {formatDisplayDate(project.startDate)} →
                  </span>
                  <span className="whitespace-nowrap">{endLabel}</span>
                </span>
              </ProjectMetric>
            </dl>
          </div>
        );
      })}
    </div>
  );
};
