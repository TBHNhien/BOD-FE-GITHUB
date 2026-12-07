"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Layers, Pencil, Plus, Trash2 } from "lucide-react";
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
import { PROJECT_LIFECYCLE, type ProjectPhaseStatus } from "../constants/project.constants";
import type { ProjectDossierPermissions } from "../hooks/useProjectDossier";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { canDeletePhase } from "../schemas/project.schema";
import { deleteProjectPhase } from "../services/project.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import { formatProjectMoney } from "../utils/project.money";
import { ProjectPhaseFormDrawer } from "./ProjectPhaseFormDrawer";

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
  permissions: { canUpdate, canFinanceUpdate },
}: {
  project: ProjectDetail;
  permissions: ProjectDossierPermissions;
}) => {
  const t = useTranslations("projects.phases");
  const tStatus = useTranslations("projects.phaseStatus");
  const { confirmDestructive } = useConfirm();
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const projectAccepted = project.status === PROJECT_LIFECYCLE.ACCEPTED;

  const phasesQuery = useQuery(projectQueries.phases(projectId));
  const [editor, setEditor] = useState<{ open: boolean; phase: ProjectPhase | null }>({
    open: false,
    phase: null,
  });
  const phases = [...(phasesQuery.data ?? [])].sort((a, b) => a.sequence - b.sequence);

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
            const currency = phase.latestFinance?.currency ?? project.contract?.currency ?? "VND";
            const contractValue = formatProjectMoney(
              phase.contractValue ?? phase.latestFinance?.allocatedValue ?? null,
              currency,
            );
            const actualCost = formatProjectMoney(
              phase.actualCost ?? phase.latestFinance?.actualCostCumulative ?? null,
              currency,
            );
            const receivable = formatProjectMoney(phase.phaseReceivableAmount ?? null, currency);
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
                      {t("fields.contractValue")}
                    </dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {contractValue ?? t("noData")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">{t("fields.actualCost")}</dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {actualCost ?? t("noData")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">{t("fields.receivable")}</dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {receivable ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">
                      {t("fields.actualEndDate")}
                    </dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {formatDisplayDate(phase.actualEndDate) || t("noData")}
                    </dd>
                  </div>
                </dl>
                {phase.cashSource === "LEGACY_UNASSIGNED_TOTAL" && (
                  <p className="text-muted-foreground text-xs">{t("legacyCash")}</p>
                )}

                {Boolean(phase.description) && (
                  <TruncatedText
                    text={phase.description!}
                    lines={2}
                    className="text-muted-foreground text-xs"
                  />
                )}

                {canUpdate && (
                  <div className="flex flex-wrap gap-2">
                    <AppButton
                      type="button"
                      size="sm"
                      variant="outline"
                      leftIcon={<Pencil className="size-3.5" />}
                      onClick={() => setEditor({ open: true, phase })}
                    >
                      {t("edit")}
                    </AppButton>
                    {!projectAccepted && canDeletePhase(phase) && (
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
              </li>
            );
          })}
        </ul>
      )}

      <ProjectPhaseFormDrawer
        open={editor.open}
        onOpenChange={(open) => setEditor((prev) => ({ ...prev, open }))}
        project={project}
        phase={editor.phase}
        canUpdate={canUpdate && !(projectAccepted && editor.phase === null)}
        canFinanceUpdate={canFinanceUpdate}
      />
    </div>
  );
};
