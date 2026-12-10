"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Layers, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { AppButton, EmptyState, ErrorState, Skeleton, useConfirm } from "@/shared/components";
import { PROJECT_LIFECYCLE } from "../constants/project.constants";
import type { ProjectDossierPermissions } from "../hooks/useProjectDossier";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { deleteProjectPhase } from "../services/project.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import { ProjectPhaseInlineCard } from "./ProjectPhaseInlineCard";

export const ProjectPhasesTab = ({
  project,
  permissions: { canUpdate, canFinanceUpdate },
}: {
  project: ProjectDetail;
  permissions: ProjectDossierPermissions;
}) => {
  const t = useTranslations("projects.phases");
  const { confirmDestructive } = useConfirm();
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const projectAccepted = project.status === PROJECT_LIFECYCLE.ACCEPTED;

  const phasesQuery = useQuery(projectQueries.phases(projectId));
  const contract = useQuery(projectQueries.contract(projectId)).data ?? null;
  const [addingNew, setAddingNew] = useState(false);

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
            queryClient.invalidateQueries({ queryKey: projectKeys.financialDetails(projectId) }),
            queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) }),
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
        {canUpdate && !addingNew && (
          <AppButton
            type="button"
            leftIcon={<Plus className="size-4" />}
            onClick={() => setAddingNew(true)}
          >
            {t("add")}
          </AppButton>
        )}
      </div>

      {phases.length === 0 && !addingNew ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <ul className="grid grid-cols-1 gap-4">
          {addingNew && (
            <ProjectPhaseInlineCard
              project={project}
              phase={null}
              contract={contract}
              projectAccepted={projectAccepted}
              canUpdate={canUpdate}
              canFinanceUpdate={canFinanceUpdate}
              onCancelCreate={() => setAddingNew(false)}
              onCreated={() => setAddingNew(false)}
            />
          )}
          {phases.map((phase) => (
            <ProjectPhaseInlineCard
              key={phase.id}
              project={project}
              phase={phase}
              contract={contract}
              projectAccepted={projectAccepted}
              canUpdate={canUpdate}
              canFinanceUpdate={canFinanceUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
