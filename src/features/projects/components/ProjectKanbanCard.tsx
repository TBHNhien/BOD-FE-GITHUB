"use client";

import { useTranslations } from "next-intl";
import { AppButton, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import { SCHEDULE_TONE } from "../configs/project.columns";
import { NEXT_LIFECYCLE, type ProjectLifecycleStatus } from "../constants/project.constants";
import type { ProjectListItem } from "../types/project.type";
import {
  EM_DASH,
  getPnlToneClass,
  industryLabel,
  readProjectFigures,
} from "../utils/project.metrics";
import { ProjectHealthBar } from "./ProjectHealthBar";

interface ProjectKanbanCardProps {
  project: ProjectListItem;
  canUpdate: boolean;
  isDragging: boolean;
  onDragStart: (project: ProjectListItem) => void;
  onDragEnd: () => void;
  onOpenDetail: (project: ProjectListItem) => void;
  onQuickStatusChange: (project: ProjectListItem, nextStatus: ProjectLifecycleStatus) => void;
}

/**
 * Thẻ dự án trên Kanban. Có `Project.Update` thì thẻ kéo được và chỉ tên dự án mở chi tiết
 * (bấm nhầm khi định kéo không nhảy trang); không có thì cả thẻ là vùng bấm.
 */
export const ProjectKanbanCard = ({
  project,
  canUpdate,
  isDragging,
  onDragStart,
  onDragEnd,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanCardProps) => {
  const tProjects = useTranslations("projects");
  const tStatus = useTranslations("projects.status");
  const tSchedule = useTranslations("projects.schedule");
  const tMeta = useTranslations("projects.listMeta");

  const nextStatus = NEXT_LIFECYCLE[project.status];
  const figures = readProjectFigures(project);
  const revenue =
    figures.revenueBillion === null ? EM_DASH : formatBillionVnd(figures.revenueBillion);
  const usage = figures.budgetUsagePercent;

  return (
    <div
      draggable={canUpdate}
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", String(project.id));
        onDragStart(project);
      }}
      onDragEnd={onDragEnd}
      tabIndex={0}
      onClick={canUpdate ? undefined : () => onOpenDetail(project)}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpenDetail(project);
        }
      }}
      className={cn(
        "border-border bg-card hover:border-primary/40 focus-visible:border-primary rounded-xl border p-3.5 shadow-2xs transition-colors outline-none",
        canUpdate ? "cursor-grab active:cursor-grabbing" : "cursor-pointer",
        isDragging && "opacity-40",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-primary font-mono text-xs font-semibold">{project.code}</span>
        <span className="text-foreground text-xs font-bold tabular-nums">{revenue}</span>
      </div>
      <h4 className="text-foreground mt-1.5 text-sm leading-snug font-semibold">
        {canUpdate ? (
          <button
            type="button"
            onClick={() => onOpenDetail(project)}
            className="hover:text-primary focus-visible:text-primary cursor-pointer text-left underline-offset-2 transition-colors outline-none hover:underline focus-visible:underline"
          >
            {project.name}
          </button>
        ) : (
          project.name
        )}
      </h4>
      <p className="text-muted-foreground mt-0.5 text-xs leading-snug">
        {industryLabel(project.industries)} • {project.managerName || EM_DASH}
      </p>
      <div className="mt-2">
        <StatusBadge tone={SCHEDULE_TONE[project.scheduleStatus]} className="whitespace-nowrap">
          {tSchedule(project.scheduleStatus)}
        </StatusBadge>
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="flex items-baseline justify-between text-xs tabular-nums">
          <span className="text-foreground font-semibold">
            {tProjects("progressLabel", { progress: project.progressPercent })}
          </span>
          <span
            className={cn(
              figures.isCostOverrun ? "text-warning font-semibold" : "text-muted-foreground",
            )}
          >
            {usage === null ? EM_DASH : tMeta("costShort", { value: Math.round(usage) })}
          </span>
        </div>
        <ProjectHealthBar
          progress={project.progressPercent}
          costUsedPercent={usage ?? 0}
          isCostOverrun={figures.isCostOverrun}
        />
      </div>
      <p className="text-muted-foreground mt-2.5 text-xs tabular-nums">
        <span className={cn("font-semibold", getPnlToneClass(figures.plannedPnlBillion))}>
          {figures.plannedPnlBillion === null
            ? EM_DASH
            : tMeta("pnl", { value: formatSignedBillionVnd(figures.plannedPnlBillion) })}
        </span>
        {" • "}
        {tMeta("headcount", { value: project.headcount })}
        {" • "}
        {tMeta("manMonths", { value: formatDecimal(project.estimatedManMonths) })}
      </p>
      {canUpdate && nextStatus && (
        <div className="border-border/70 mt-3 space-y-2 border-t pt-2.5">
          <p className="text-muted-foreground text-xs leading-snug font-medium">
            {tProjects("kanbanMoveLabel")}
          </p>
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            className="w-full min-w-0"
            aria-label={tProjects("kanbanMove", { status: tStatus(nextStatus) })}
            onClick={(event) => {
              event.stopPropagation();
              onQuickStatusChange(project, nextStatus);
            }}
          >
            {tStatus(nextStatus)}
          </AppButton>
        </div>
      )}
    </div>
  );
};
