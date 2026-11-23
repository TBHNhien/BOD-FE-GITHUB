"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppButton, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import { LIFECYCLE_TONE, SCHEDULE_TONE } from "../configs/project.columns";
import {
  LIFECYCLE_COUNT_KEY,
  NEXT_LIFECYCLE,
  PROJECT_LIFECYCLE_LIST,
  type ProjectLifecycleStatus,
} from "../constants/project.constants";
import type { ProjectListItem, ProjectStatusCounts } from "../types/project.type";
import {
  EM_DASH,
  getPnlToneClass,
  industryLabel,
  readProjectFigures,
} from "../utils/project.metrics";
import { ProjectHealthBar } from "./ProjectHealthBar";

interface ProjectKanbanBoardProps {
  columns: Record<ProjectLifecycleStatus, ProjectListItem[]>;
  counts?: ProjectStatusCounts;
  canUpdate: boolean;
  onOpenDetail: (project: ProjectListItem) => void;
  onQuickStatusChange: (project: ProjectListItem, nextStatus: ProjectLifecycleStatus) => void;
}

export const ProjectKanbanBoard = ({
  columns,
  counts,
  canUpdate,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanBoardProps) => {
  const tProjects = useTranslations("projects");
  const tStatus = useTranslations("projects.status");
  const tSchedule = useTranslations("projects.schedule");
  const tMeta = useTranslations("projects.listMeta");
  // Kéo thả HTML5: chỉ khi có Project.Update. Nút "Chuyển sang…" vẫn dùng được bằng bàn phím và màn cảm ứng.
  const [dragged, setDragged] = useState<ProjectListItem | null>(null);
  const [overColumn, setOverColumn] = useState<ProjectLifecycleStatus | null>(null);

  const endDrag = () => {
    setDragged(null);
    setOverColumn(null);
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
      {PROJECT_LIFECYCLE_LIST.map((statusKey) => {
        const columnItems = columns[statusKey];
        const total = counts?.[LIFECYCLE_COUNT_KEY[statusKey]] ?? columnItems.length;

        const isDropTarget = Boolean(canUpdate && dragged && dragged.status !== statusKey);
        const isHovered = isDropTarget && overColumn === statusKey;

        return (
          <div
            key={statusKey}
            onDragOver={(event) => {
              if (!isDropTarget) return;
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
              if (overColumn !== statusKey) setOverColumn(statusKey);
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setOverColumn((current) => (current === statusKey ? null : current));
              }
            }}
            onDrop={(event) => {
              if (!isDropTarget || !dragged) return;
              event.preventDefault();
              const project = dragged;
              endDrag();
              onQuickStatusChange(project, statusKey);
            }}
            className={cn(
              "border-border bg-muted/30 flex flex-col rounded-2xl border p-3.5 transition-colors",
              isDropTarget && "border-primary/40 border-dashed",
              isHovered && "border-primary bg-accent/60",
            )}
          >
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <StatusBadge tone={LIFECYCLE_TONE[statusKey]}>{tStatus(statusKey)}</StatusBadge>
              <span className="bg-card text-muted-foreground rounded-full px-2 py-0.5 text-xs font-bold tabular-nums">
                {total}
              </span>
            </div>

            <div className="min-h-16 space-y-3">
              {columnItems.map((project) => {
                const nextStatus = NEXT_LIFECYCLE[project.status];
                const figures = readProjectFigures(project);
                const revenue =
                  figures.revenueBillion === null
                    ? EM_DASH
                    : formatBillionVnd(figures.revenueBillion);
                const usage = figures.budgetUsagePercent;

                return (
                  <div
                    key={project.id}
                    draggable={canUpdate}
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = "move";
                      event.dataTransfer.setData("text/plain", String(project.id));
                      setDragged(project);
                    }}
                    onDragEnd={endDrag}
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
                      dragged?.id === project.id && "opacity-40",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-primary font-mono text-xs font-semibold">
                        {project.code}
                      </span>
                      <span className="text-foreground text-xs font-bold tabular-nums">
                        {revenue}
                      </span>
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
                      <StatusBadge
                        tone={SCHEDULE_TONE[project.scheduleStatus]}
                        className="whitespace-nowrap"
                      >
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
                            figures.isCostOverrun
                              ? "text-warning font-semibold"
                              : "text-muted-foreground",
                          )}
                        >
                          {usage === null
                            ? EM_DASH
                            : tMeta("costShort", { value: Math.round(usage) })}
                        </span>
                      </div>
                      <ProjectHealthBar
                        progress={project.progressPercent}
                        costUsedPercent={usage ?? 0}
                        isCostOverrun={figures.isCostOverrun}
                      />
                    </div>
                    <p className="text-muted-foreground mt-2.5 text-xs tabular-nums">
                      <span
                        className={cn("font-semibold", getPnlToneClass(figures.plannedPnlBillion))}
                      >
                        {figures.plannedPnlBillion === null
                          ? EM_DASH
                          : tMeta("pnl", {
                              value: formatSignedBillionVnd(figures.plannedPnlBillion),
                            })}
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
                          aria-label={tProjects("kanbanMove", {
                            status: tStatus(nextStatus),
                          })}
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
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
