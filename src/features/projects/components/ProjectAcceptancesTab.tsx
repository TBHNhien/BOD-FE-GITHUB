"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ClipboardCheck, PenLine, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, EmptyState, ErrorState, Skeleton, StatusBadge } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { ProjectDossierPermissions } from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import { toAcceptanceSignPayload } from "../schemas/project-dossier.schema";
import { previewAcceptanceSign, signAcceptance } from "../services/project-dossier.service";
import type { ProjectDetail } from "../types/project.type";
import type { ProjectAcceptanceListItem } from "../types/project-dossier.type";
import {
  availableLifecycleActions,
  DOSSIER_LIST_PARAMS,
  DOSSIER_STATUS_TONE,
  isSignableStatus,
  moneyOrDash,
  phaseLabelMap,
} from "../utils/project-dossier.utils";
import { EM_DASH } from "../utils/project.metrics";
import { ProjectAcceptanceFormDrawer } from "./ProjectAcceptanceFormDrawer";
import { ProjectDossierLifecycleMenu } from "./ProjectDossierLifecycleMenu";
import { ProjectSignDrawer } from "./ProjectSignDrawer";

export const ProjectAcceptancesTab = ({
  project,
  permissions,
}: {
  project: ProjectDetail;
  permissions: ProjectDossierPermissions;
}) => {
  const t = useTranslations("projects.acceptances");
  const tDossier = useTranslations("projects.dossier");
  const projectId = String(project.id);
  const { canUpdate, canConfirm } = permissions;

  const query = useQuery(projectQueries.acceptances(projectId, DOSSIER_LIST_PARAMS));
  const phasesQuery = useQuery(projectQueries.phases(projectId));
  const [editor, setEditor] = useState<{ open: boolean; acceptanceId: number | null }>({
    open: false,
    acceptanceId: null,
  });
  const [signTarget, setSignTarget] = useState<ProjectAcceptanceListItem | null>(null);

  if (query.isPending) {
    return <Skeleton className="h-48 w-full rounded-2xl" />;
  }

  if (query.isError) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const phases = phasesQuery.data ?? [];
  const acceptances = query.data.items;
  const phaseLabels = phaseLabelMap(phases);
  const showSign = (acceptance: ProjectAcceptanceListItem) =>
    canConfirm && isSignableStatus(acceptance.status);
  const hasLifecycle = (acceptance: ProjectAcceptanceListItem) =>
    availableLifecycleActions(acceptance.status, {
      isSowVersion: false,
      canUpdate,
      canCorrect: permissions.canCorrect,
    }).length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="text-primary size-5" />
          <h3 className="text-foreground text-base font-bold">{t("listTitle")}</h3>
        </div>
        {canUpdate && (
          <AppButton
            type="button"
            leftIcon={<Plus className="size-4" />}
            onClick={() => setEditor({ open: true, acceptanceId: null })}
          >
            {t("add")}
          </AppButton>
        )}
      </div>

      {acceptances.length === 0 ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {acceptances.map((acceptance) => (
            <li
              key={acceptance.id}
              className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
            >
              <button
                type="button"
                className="focus-visible:ring-ring -m-1 flex flex-1 cursor-pointer flex-col gap-3 rounded-xl p-1 text-left focus-visible:ring-2 focus-visible:outline-none"
                onClick={() => setEditor({ open: true, acceptanceId: acceptance.id })}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0 space-y-1">
                    <span className="text-muted-foreground block font-mono text-xs font-semibold">
                      {acceptance.number}
                    </span>
                    <span className="text-foreground block text-base font-bold">
                      {acceptance.name}
                    </span>
                  </span>
                  <StatusBadge
                    tone={DOSSIER_STATUS_TONE[acceptance.status]}
                    className="whitespace-nowrap"
                  >
                    {tDossier(`status.${acceptance.status}`)}
                  </StatusBadge>
                </span>

                <span className="grid grid-cols-2 gap-3 text-xs">
                  <span className="block">
                    <span className="text-muted-foreground block font-medium">
                      {t("acceptedValueThisTime")}
                    </span>
                    <span className="text-foreground block text-lg font-bold tabular-nums">
                      {moneyOrDash(acceptance.acceptedValueThisTime, acceptance.currency)}
                    </span>
                  </span>
                  <span className="block">
                    <span className="text-muted-foreground block font-medium">
                      {t("acceptanceDate")}
                    </span>
                    <span className="text-foreground block font-semibold tabular-nums">
                      {formatDisplayDate(acceptance.acceptanceDate) || EM_DASH}
                    </span>
                  </span>
                </span>
              </button>

              {acceptance.status === "SIGNED" && acceptance.missingSignedCopy && (
                <div>
                  <StatusBadge tone="warning" className="whitespace-nowrap">
                    {tDossier("missingSignedCopy")}
                  </StatusBadge>
                </div>
              )}

              {(showSign(acceptance) || hasLifecycle(acceptance)) && (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {showSign(acceptance) && (
                      <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PenLine className="size-3.5" />}
                        onClick={() => setSignTarget(acceptance)}
                      >
                        {t("sign")}
                      </AppButton>
                    )}
                  </div>
                  <ProjectDossierLifecycleMenu
                    projectId={projectId}
                    projectRevision={project.projectRevision ?? 0}
                    target={{ kind: "acceptance", acceptanceId: acceptance.id }}
                    status={acceptance.status}
                    documentLabel={`${acceptance.number} · ${acceptance.name}`}
                    permissions={permissions}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <ProjectAcceptanceFormDrawer
        open={editor.open}
        onOpenChange={(open) => setEditor((prev) => ({ ...prev, open }))}
        project={project}
        phases={phases}
        acceptanceId={editor.acceptanceId}
        canUpdate={canUpdate}
      />

      <ProjectSignDrawer
        open={signTarget !== null}
        onOpenChange={(open) => {
          if (!open) setSignTarget(null);
        }}
        projectId={projectId}
        title={t("signTitle")}
        description={signTarget ? `${signTarget.number} · ${signTarget.name}` : undefined}
        submitLabel={t("sign")}
        successMessage={t("signedSuccess")}
        canConfirm={canConfirm}
        previewKey={`acceptance-${signTarget?.id ?? 0}`}
        currency={signTarget?.currency}
        phaseLabels={phaseLabels}
        onPreview={(values, options) =>
          previewAcceptanceSign(
            projectId,
            signTarget?.id ?? 0,
            toAcceptanceSignPayload(values, project.projectRevision ?? 0),
            options,
          )
        }
        onSubmit={(values) =>
          signAcceptance(
            projectId,
            signTarget?.id ?? 0,
            toAcceptanceSignPayload(values, project.projectRevision ?? 0),
          )
        }
      />
    </div>
  );
};
