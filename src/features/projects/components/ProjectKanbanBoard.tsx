"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import { PROJECT_STATUS_TONE } from "../configs/project.columns";
import { PROJECT_STATUS_LIST, type ProjectStatus } from "../constants/project.constants";
import type { ProjectRecord } from "../types/project.type";
import { computeProjectMetrics, getPnlToneClass } from "../utils/project.metrics";

interface ProjectKanbanBoardProps {
  items: ProjectRecord[];
  canUpdate: boolean;
  onOpenDetail: (project: ProjectRecord) => void;
  onQuickStatusChange: (project: ProjectRecord, nextStatus: ProjectStatus) => void;
}

const NEXT_STATUS_MAP: Record<ProjectStatus, ProjectStatus | null> = {
  on_track: "almost_done",
  watching: "on_track",
  almost_done: "completed",
  completed: null,
};

export const ProjectKanbanBoard = ({
  items,
  canUpdate,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanBoardProps) => {
  const tProjects = useTranslations("projects");
  const tStatus = useTranslations("projects.status");
  const tMeta = useTranslations("projects.listMeta");

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {PROJECT_STATUS_LIST.map((statusKey) => {
        const columnItems = items.filter((p) => p.status === statusKey);

        return (
          <div
            key={statusKey}
            className="border-border bg-muted/30 flex flex-col rounded-2xl border p-3.5"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <StatusBadge tone={PROJECT_STATUS_TONE[statusKey]}>{tStatus(statusKey)}</StatusBadge>
              <span className="bg-card text-muted-foreground rounded-full px-2 py-0.5 text-xs font-bold">
                {columnItems.length}
              </span>
            </div>

            <div className="space-y-3">
              {columnItems.map((project) => {
                const nextStatus = NEXT_STATUS_MAP[project.status];
                const { plannedPnl } = computeProjectMetrics(project);

                return (
                  <div
                    key={project.id}
                    tabIndex={0}
                    onClick={() => onOpenDetail(project)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onOpenDetail(project);
                      }
                    }}
                    className="border-border bg-card hover:border-primary/40 focus-visible:border-primary cursor-pointer rounded-xl border p-3.5 shadow-2xs transition-colors outline-none"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-primary font-mono text-xs font-semibold">
                        {project.code}
                      </span>
                      <span className="text-foreground text-xs font-bold tabular-nums">
                        {formatBillionVnd(project.contractValue)}
                      </span>
                    </div>

                    <h4 className="text-foreground mt-1.5 text-sm font-semibold">{project.name}</h4>
                    <p className="text-muted-foreground mt-0.5 text-xs">
                      {project.businessUnit} • PM: {project.pmName}
                    </p>
                    <p className="text-muted-foreground mt-1.5 text-xs tabular-nums">
                      <span className={cn("font-semibold", getPnlToneClass(plannedPnl))}>
                        {tMeta("pnl", { value: formatSignedBillionVnd(plannedPnl) })}
                      </span>
                      {" • "}
                      {tMeta("headcount", { value: project.headcount })}
                      {" • "}
                      {tMeta("manMonths", { value: formatDecimal(project.manMonths) })}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-muted-foreground text-xs font-medium tabular-nums">
                        {tProjects("progressLabel", { progress: project.progress })}
                      </span>

                      {Boolean(canUpdate && nextStatus) && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (nextStatus) {
                              onQuickStatusChange(project, nextStatus);
                            }
                          }}
                          className="bg-muted text-foreground hover:bg-primary hover:text-primary-foreground inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium transition-colors"
                        >
                          {nextStatus ? tStatus(nextStatus) : ""}
                          <ArrowRight className="size-3" />
                        </button>
                      )}
                    </div>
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
