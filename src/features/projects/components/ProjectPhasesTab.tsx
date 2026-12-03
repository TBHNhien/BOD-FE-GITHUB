"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { BadgeCheck, CircleDollarSign, Layers, Pencil, Plus, Trash2, Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import {
  AppButton,
  EmptyState,
  ErrorState,
  Skeleton,
  StatusBadge,
  TruncatedText,
  useConfirm,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatNumber } from "@/shared/utils/format.utils";
import {
  PROJECT_LIFECYCLE,
  PROJECT_PHASE_STATUS,
  type ProjectPhaseStatus,
} from "../constants/project.constants";
import type { ProjectDossierPermissions } from "../hooks/useProjectDossier";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { canDeletePhase } from "../schemas/project.schema";
import { deleteProjectPhase } from "../services/project.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import { EM_DASH } from "../utils/project.metrics";
import { formatProjectMoney } from "../utils/project.money";
import { ProjectAllocationsPanel } from "./ProjectAllocationsPanel";
import { ProjectPhaseAcceptDrawer } from "./ProjectPhaseAcceptDrawer";
import { ProjectPhaseFinanceDrawer } from "./ProjectPhaseFinanceDrawer";
import { ProjectPhaseFormDrawer } from "./ProjectPhaseFormDrawer";
import { ProjectPhaseReopenDrawer } from "./ProjectPhaseReopenDrawer";

const PHASE_TONE: Record<
  ProjectPhaseStatus,
  "neutral" | "success" | "warning" | "danger" | "info"
> = {
  PLANNED: "neutral",
  IN_PROGRESS: "info",
  PENDING_ACCEPTANCE: "warning",
  ACCEPTED: "success",
  ON_HOLD: "warning",
  CANCELLED: "danger",
};

export const ProjectPhasesTab = ({
  project,
  permissions: { canUpdate, canConfirm, canCorrect, canFinanceUpdate },
}: {
  project: ProjectDetail;
  permissions: ProjectDossierPermissions;
}) => {
  const t = useTranslations("projects.phases");
  const tDossier = useTranslations("projects.dossier");
  const tStatus = useTranslations("projects.phaseStatus");
  const tFinance = useTranslations("projects.phaseFinance");
  const { confirmDestructive } = useConfirm();
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const projectAccepted = project.status === PROJECT_LIFECYCLE.ACCEPTED;

  const phasesQuery = useQuery(projectQueries.phases(projectId));
  const [editor, setEditor] = useState<{ open: boolean; phase: ProjectPhase | null }>({
    open: false,
    phase: null,
  });
  const [financePhase, setFinancePhase] = useState<ProjectPhase | null>(null);
  const [acceptingPhase, setAcceptingPhase] = useState<ProjectPhase | null>(null);
  const [reopeningPhase, setReopeningPhase] = useState<ProjectPhase | null>(null);

  const phases = [...(phasesQuery.data ?? [])].sort((a, b) => a.sequence - b.sequence);
  const nextSequence = phases.reduce((max, phase) => Math.max(max, phase.sequence), 0) + 1 || 1;

  const handleDelete = (phase: ProjectPhase) => {
    confirmDestructive({
      title: t("deleteTitle", { name: phase.name }),
      description: t("deleteDescription"),
      confirmText: t("deleteConfirm"),
      onConfirm: async () => {
        const res = await deleteProjectPhase(projectId, phase.id, project.projectRevision ?? 0);
        if (
          handleApiResponse(res, {
            successMessage: t("deletedSuccess"),
          })
        ) {
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: projectKeys.phases(projectId) }),
            queryClient.invalidateQueries({
              queryKey: projectKeys.detail(projectId),
              exact: true,
            }),
            queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
          ]);
        }
      },
    });
  };

  if (phasesQuery.isPending) {
    return <Skeleton className="h-48 w-full rounded-2xl" />;
  }

  if (phasesQuery.isError) {
    return <ErrorState error={phasesQuery.error} onRetry={() => void phasesQuery.refetch()} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="text-primary size-5" />
          <h3 className="text-foreground text-base font-bold">{t("listTitle")}</h3>
        </div>
        {canUpdate && !projectAccepted && (
          <AppButton
            type="button"
            leftIcon={<Plus className="size-4" />}
            onClick={() => setEditor({ open: true, phase: null })}
          >
            {t("add")}
          </AppButton>
        )}
      </div>

      {phases.length === 0 ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {phases.map((phase) => {
            const usage =
              phase.latestFinance?.budgetUsagePercent === null ||
              phase.latestFinance?.budgetUsagePercent === undefined
                ? null
                : phase.latestFinance.budgetUsagePercent;
            const allocated = formatProjectMoney(
              phase.latestFinance?.allocatedValue ?? null,
              phase.latestFinance?.currency ?? "VND",
            );
            // Phân bổ lại giai đoạn đã huỷ đi qua PUT phase-allocations (Update); còn lại là FinanceUpdate.
            const canRecordFinance =
              phase.status === PROJECT_PHASE_STATUS.CANCELLED ? canUpdate : canFinanceUpdate;
            return (
              <li
                key={phase.id}
                className="border-border bg-card space-y-3 rounded-2xl border p-5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="text-muted-foreground font-mono text-xs font-semibold">
                      {phase.code} · #{phase.sequence}
                    </p>
                    <h4 className="text-foreground text-base font-bold">{phase.name}</h4>
                  </div>
                  <StatusBadge tone={PHASE_TONE[phase.status]} className="whitespace-nowrap">
                    {tStatus(phase.status)}
                  </StatusBadge>
                </div>

                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-muted-foreground font-medium">
                      {t("fields.progressPercent")}
                    </dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {formatNumber(phase.progressPercent)}%
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">{t("planRange")}</dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {formatDisplayDate(phase.plannedStartDate) || EM_DASH}
                      {" → "}
                      {formatDisplayDate(phase.plannedEndDate) || EM_DASH}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">
                      {tFinance("fields.allocatedValue")}
                    </dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {allocated ?? EM_DASH}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">{tFinance("usage")}</dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {usage === null ? EM_DASH : `${formatNumber(usage)}%`}
                    </dd>
                  </div>
                </dl>

                {Boolean(phase.description) && (
                  <TruncatedText
                    text={phase.description!}
                    lines={2}
                    className="text-muted-foreground text-xs"
                  />
                )}

                {(canUpdate || canRecordFinance) && (
                  <div className="flex flex-wrap gap-2">
                    {canUpdate && (
                      <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<Pencil className="size-3.5" />}
                        onClick={() => setEditor({ open: true, phase })}
                      >
                        {t("edit")}
                      </AppButton>
                    )}
                    {canRecordFinance && (
                      <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<CircleDollarSign className="size-3.5" />}
                        onClick={() => setFinancePhase(phase)}
                        disabled={
                          phase.status === PROJECT_PHASE_STATUS.CANCELLED &&
                          phase.latestFinance === null
                        }
                      >
                        {phase.status === PROJECT_PHASE_STATUS.CANCELLED
                          ? tFinance("adjust")
                          : tFinance("record")}
                      </AppButton>
                    )}
                    {canUpdate && !projectAccepted && canDeletePhase(phase) && (
                      <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<Trash2 className="size-3.5" />}
                        onClick={() => handleDelete(phase)}
                      >
                        {t("delete")}
                      </AppButton>
                    )}
                  </div>
                )}

                {canConfirm && phase.status === PROJECT_PHASE_STATUS.PENDING_ACCEPTANCE && (
                  <div className="flex flex-wrap gap-2">
                    <AppButton
                      type="button"
                      size="sm"
                      leftIcon={<BadgeCheck className="size-3.5" />}
                      onClick={() => setAcceptingPhase(phase)}
                    >
                      {tDossier("phaseAccept.button")}
                    </AppButton>
                  </div>
                )}

                {canCorrect && phase.status === PROJECT_PHASE_STATUS.ACCEPTED && (
                  <div className="flex flex-wrap gap-2">
                    <AppButton
                      type="button"
                      size="sm"
                      variant="outline"
                      leftIcon={<Undo2 className="size-3.5" />}
                      onClick={() => setReopeningPhase(phase)}
                    >
                      {tDossier("phaseReopen.button")}
                    </AppButton>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <ProjectAllocationsPanel project={project} canUpdate={canUpdate} />

      <ProjectPhaseFormDrawer
        open={editor.open}
        onOpenChange={(open) => setEditor((prev) => ({ ...prev, open }))}
        project={project}
        phase={editor.phase}
        nextSequence={nextSequence}
        canUpdate={canUpdate && !(projectAccepted && editor.phase === null)}
      />

      <ProjectPhaseFinanceDrawer
        open={financePhase !== null}
        onOpenChange={(open) => {
          if (!open) setFinancePhase(null);
        }}
        projectId={projectId}
        projectRevision={project.projectRevision ?? 0}
        phase={financePhase}
      />

      <ProjectPhaseAcceptDrawer
        open={acceptingPhase !== null}
        onOpenChange={(open) => {
          if (!open) setAcceptingPhase(null);
        }}
        project={project}
        phase={acceptingPhase}
      />

      <ProjectPhaseReopenDrawer
        open={reopeningPhase !== null}
        onOpenChange={(open) => {
          if (!open) setReopeningPhase(null);
        }}
        project={project}
        phase={reopeningPhase}
      />
    </div>
  );
};
