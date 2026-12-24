"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FilePlus2, PenLine, ScrollText } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, EmptyState, ErrorState, Skeleton, StatusBadge } from "@/shared/components";
import type { ApiResponse, RequestOptions } from "@/shared/types/api.type";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { ProjectDossierPermissions } from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import {
  addendumDisplayName,
  addendumDisplayNumber,
  toAddendumSignPayload,
  type SignDocumentFormValues,
} from "../schemas/project-dossier.schema";
import { previewAddendumSign, signAddendum } from "../services/project-dossier.service";
import type { ProjectDetail } from "../types/project.type";
import type {
  ProjectAddendumListItem,
  ProjectDossierMutationResult,
  SignPreviewResult,
} from "../types/project-dossier.type";
import {
  availableLifecycleActions,
  DOSSIER_LIST_PARAMS,
  DOSSIER_STATUS_TONE,
  isSignableStatus,
  moneyOrZero,
  phaseLabelMap,
} from "../utils/project-dossier.utils";
import { EM_DASH } from "../utils/project.metrics";
import { ProjectAddendumFormDrawer } from "./ProjectAddendumFormDrawer";
import { ProjectDossierLifecycleMenu } from "./ProjectDossierLifecycleMenu";
import { ProjectSignDrawer } from "./ProjectSignDrawer";

export const ProjectAddendaTab = ({
  project,
  permissions,
}: {
  project: ProjectDetail;
  permissions: ProjectDossierPermissions;
}) => {
  const t = useTranslations("projects.addenda");
  const tDossier = useTranslations("projects.dossier");
  const projectId = String(project.id);
  const { canUpdate, canConfirm } = permissions;

  const query = useQuery(projectQueries.addenda(projectId, DOSSIER_LIST_PARAMS));
  const phasesQuery = useQuery(projectQueries.phases(projectId));
  const [editor, setEditor] = useState<{ open: boolean; addendumId: number | null }>({
    open: false,
    addendumId: null,
  });
  const [signTarget, setSignTarget] = useState<ProjectAddendumListItem | null>(null);

  if (query.isPending) {
    return <Skeleton className="h-48 w-full rounded-2xl" />;
  }

  if (query.isError) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const addenda = query.data.items;
  const phaseLabels = phaseLabelMap(phasesQuery.data ?? []);

  const runAddendumSignPreview = (
    values: SignDocumentFormValues,
    options: RequestOptions,
  ): Promise<ApiResponse<SignPreviewResult>> =>
    previewAddendumSign(
      projectId,
      signTarget?.id ?? 0,
      toAddendumSignPayload(values, project.projectRevision ?? 0),
      options,
    );

  const runAddendumSign = (
    values: SignDocumentFormValues,
  ): Promise<ApiResponse<ProjectDossierMutationResult>> =>
    signAddendum(
      projectId,
      signTarget?.id ?? 0,
      toAddendumSignPayload(values, project.projectRevision ?? 0),
    );

  const showSign = (addendum: ProjectAddendumListItem) =>
    canConfirm && isSignableStatus(addendum.status);
  const hasLifecycle = (addendum: ProjectAddendumListItem) =>
    availableLifecycleActions(addendum.status, {
      isSowVersion: false,
      canUpdate,
      canCorrect: permissions.canCorrect,
    }).length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ScrollText className="text-primary size-5" />
          <h3 className="text-foreground text-base font-bold">{t("listTitle")}</h3>
        </div>
        {canUpdate && (
          <AppButton
            type="button"
            leftIcon={<FilePlus2 className="size-4" />}
            onClick={() => setEditor({ open: true, addendumId: null })}
          >
            {t("add")}
          </AppButton>
        )}
      </div>

      {addenda.length === 0 ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {addenda.map((addendum) => (
            <li
              key={addendum.id}
              className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
            >
              <button
                type="button"
                className="focus-visible:ring-ring -m-1 flex flex-1 cursor-pointer flex-col gap-3 rounded-xl p-1 text-left focus-visible:ring-2 focus-visible:outline-none"
                onClick={() => setEditor({ open: true, addendumId: addendum.id })}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0 space-y-1">
                    <span className="text-muted-foreground block font-mono text-xs font-semibold">
                      {addendumDisplayNumber(addendum)}
                    </span>
                    <span className="text-foreground block text-base font-bold">
                      {addendumDisplayName(addendum)}
                    </span>
                  </span>
                  <StatusBadge
                    tone={DOSSIER_STATUS_TONE[addendum.status]}
                    className="whitespace-nowrap"
                  >
                    {tDossier(`status.${addendum.status}`)}
                  </StatusBadge>
                </span>

                <span className="grid grid-cols-2 gap-3 text-xs">
                  <span className="block">
                    <span className="text-muted-foreground block font-medium">
                      {t("valueDelta")}
                    </span>
                    <span className="text-foreground block font-semibold tabular-nums">
                      {moneyOrZero(addendum.valueDelta, addendum.currency, { signed: true })}
                    </span>
                  </span>
                  <span className="block">
                    <span className="text-muted-foreground block font-medium">
                      {t("effectiveDate")}
                    </span>
                    <span className="text-foreground block font-semibold tabular-nums">
                      {formatDisplayDate(addendum.effectiveDate) || EM_DASH}
                    </span>
                  </span>
                  <span className="block">
                    <span className="text-muted-foreground block font-medium">
                      {t("signedDate")}
                    </span>
                    <span className="text-foreground block font-semibold tabular-nums">
                      {formatDisplayDate(addendum.signedDate) || EM_DASH}
                    </span>
                  </span>
                  <span className="block">
                    <span className="text-muted-foreground block font-medium">
                      {tDossier("fileCount", { count: addendum.fileCount })}
                    </span>
                    {addendum.status === "SIGNED" && addendum.missingSignedCopy && (
                      <StatusBadge tone="warning" className="mt-1 whitespace-nowrap">
                        {tDossier("missingSignedCopy")}
                      </StatusBadge>
                    )}
                  </span>
                </span>
              </button>

              {(showSign(addendum) || hasLifecycle(addendum)) && (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {showSign(addendum) && (
                      <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PenLine className="size-3.5" />}
                        onClick={() => setSignTarget(addendum)}
                      >
                        {t("sign")}
                      </AppButton>
                    )}
                  </div>
                  <ProjectDossierLifecycleMenu
                    projectId={projectId}
                    projectRevision={project.projectRevision ?? 0}
                    target={{ kind: "addendum", addendumId: addendum.id }}
                    status={addendum.status}
                    documentLabel={`${addendumDisplayNumber(addendum)} · ${addendumDisplayName(addendum)}`}
                    permissions={permissions}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <ProjectAddendumFormDrawer
        open={editor.open}
        onOpenChange={(open) => setEditor((prev) => ({ ...prev, open }))}
        project={project}
        addendumId={editor.addendumId}
        canUpdate={canUpdate}
      />

      <ProjectSignDrawer
        open={signTarget !== null}
        onOpenChange={(open) => {
          if (!open) setSignTarget(null);
        }}
        projectId={projectId}
        title={t("signTitle")}
        description={
          signTarget
            ? `${addendumDisplayNumber(signTarget)} · ${addendumDisplayName(signTarget)}`
            : undefined
        }
        submitLabel={t("sign")}
        successMessage={t("signedSuccess")}
        canConfirm={canConfirm}
        previewKey={`addendum-${signTarget?.id ?? 0}`}
        currency={signTarget?.currency}
        phaseLabels={phaseLabels}
        onPreview={runAddendumSignPreview}
        onSubmit={runAddendumSign}
      />
    </div>
  );
};
