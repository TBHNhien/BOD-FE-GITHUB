"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BadgeCheck, ClipboardList, Pencil, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  EmptyState,
  ErrorState,
  FormDrawer,
  Skeleton,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  useProjectDossierRefresh,
  type ProjectDossierPermissions,
} from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import type { ProjectDetail } from "../types/project.type";
import type { SowVersion } from "../types/project-dossier.type";
import {
  canAttachFilesToStatus,
  DOSSIER_STATUS_TONE,
  isConfirmedStatus,
  isOpenSowVersionStatus,
  isSignableStatus,
  sowDisplayName,
  sowDisplayNumber,
  sowVersionName,
  sowVersionStatus,
} from "../utils/project-dossier.utils";
import { EM_DASH } from "../utils/project.metrics";
import { ProjectDocumentFilesPanel } from "./ProjectDocumentFilesPanel";
import { ProjectDossierLifecycleMenu } from "./ProjectDossierLifecycleMenu";
import { ProjectSowVersionFormDrawer } from "./ProjectSowVersionFormDrawer";

/** Các phiên bản của một SOW: vòng đời, xác nhận và tệp đính kèm theo từng phiên bản. */
export const ProjectSowVersionsDrawer = ({
  open,
  onOpenChange,
  project,
  sowId,
  permissions,
  onConfirmVersion,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  sowId: number | null;
  permissions: ProjectDossierPermissions;
  onConfirmVersion: (sowId: number, version: SowVersion) => void;
}) => {
  const t = useTranslations("projects.sows");
  const tDossier = useTranslations("projects.dossier");
  const projectId = String(project.id);
  const refresh = useProjectDossierRefresh(projectId);
  const { canUpdate, canConfirm } = permissions;
  const projectRevision = project.projectRevision ?? 0;

  const query = useQuery({
    ...projectQueries.sow(projectId, String(sowId ?? "")),
    enabled: open && sowId !== null,
  });

  const phasesQuery = useQuery({ ...projectQueries.phases(projectId), enabled: open });

  const [versionEditor, setVersionEditor] = useState<{
    open: boolean;
    version: SowVersion | null;
    basedOn: SowVersion | null;
  }>({ open: false, version: null, basedOn: null });

  const sow = query.data;
  const versions = sow ? [...sow.versions].sort((a, b) => b.versionNumber - a.versionNumber) : [];
  const hasOpenVersion = versions.some((version) => isOpenSowVersionStatus(version.status));
  const baseVersion =
    versions.find((version) => version.id === sow?.currentVersionId) ?? versions[0] ?? null;
  const canAddVersion = canUpdate && sow !== undefined && !hasOpenVersion;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("versionsTitle")}
      description={sow ? `${sowDisplayNumber(sow)} · ${sowDisplayName(sow)}` : undefined}
      icon={<ClipboardList className="size-4" />}
    >
      {canAddVersion && (
        <div className="mb-5">
          <AppButton
            type="button"
            size="sm"
            variant="outline"
            leftIcon={<Plus className="size-3.5" />}
            onClick={() => setVersionEditor({ open: true, version: null, basedOn: baseVersion })}
          >
            {t("addVersion")}
          </AppButton>
        </div>
      )}
      {query.isPending && sowId !== null && <Skeleton className="h-40 w-full rounded-xl" />}
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {sow && versions.length === 0 && <EmptyState title={t("versionsEmpty")} />}
      {sow && versions.length > 0 && (
        <ul className="divide-border divide-y">
          {versions.map((version) => (
            <li key={version.id} className="space-y-4 py-5 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="text-foreground text-base font-bold">
                    {t("versionLabel", { number: version.versionNumber })}
                    {version.id === sow.currentVersionId && (
                      <span className="text-muted-foreground ml-2 text-xs font-medium">
                        {t("currentVersion")}
                      </span>
                    )}
                  </p>
                  <TruncatedText
                    text={sowVersionName(version) || sowDisplayNumber(sow)}
                    lines={2}
                    className="text-muted-foreground text-xs"
                  />
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <StatusBadge
                    tone={DOSSIER_STATUS_TONE[sowVersionStatus(version)]}
                    className="whitespace-nowrap"
                  >
                    {tDossier(`status.${sowVersionStatus(version)}`)}
                  </StatusBadge>
                  <ProjectDossierLifecycleMenu
                    projectId={projectId}
                    projectRevision={projectRevision}
                    target={{ kind: "sowVersion", sowId: sow.id, versionId: version.id }}
                    status={version.status}
                    documentLabel={`${sowDisplayNumber(sow)} · ${t("versionLabel", { number: version.versionNumber })}`}
                    permissions={permissions}
                  />
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-muted-foreground font-medium">{t("plannedStartDate")}</dt>
                  <dd className="text-foreground font-semibold tabular-nums">
                    {formatDisplayDate(version.plannedStartDate ?? version.effectiveDate) ||
                      EM_DASH}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground font-medium">{t("confirmedDate")}</dt>
                  <dd className="text-foreground font-semibold tabular-nums">
                    {formatDisplayDate(version.confirmationDate ?? version.confirmedDate) ||
                      EM_DASH}
                  </dd>
                </div>
              </dl>

              {isConfirmedStatus(version.status) && version.missingSignedCopy && (
                <StatusBadge tone="warning" className="whitespace-nowrap">
                  {tDossier("missingSignedCopy")}
                </StatusBadge>
              )}

              {((canUpdate && version.status === "DRAFT") ||
                (canConfirm && isSignableStatus(version.status))) && (
                <div className="flex flex-wrap gap-2">
                  {canUpdate && version.status === "DRAFT" && (
                    <AppButton
                      type="button"
                      size="sm"
                      variant="outline"
                      leftIcon={<Pencil className="size-3.5" />}
                      onClick={() => setVersionEditor({ open: true, version, basedOn: null })}
                    >
                      {t("editVersion")}
                    </AppButton>
                  )}
                  {canConfirm && isSignableStatus(version.status) && (
                    <AppButton
                      type="button"
                      size="sm"
                      variant="outline"
                      leftIcon={<BadgeCheck className="size-3.5" />}
                      onClick={() => onConfirmVersion(sow.id, version)}
                    >
                      {t("confirm", { number: version.versionNumber })}
                    </AppButton>
                  )}
                </div>
              )}

              <ProjectDocumentFilesPanel
                projectId={projectId}
                projectRevision={projectRevision}
                target={{ kind: "sowVersion", sowId: sow.id, versionId: version.id }}
                files={version.files ?? []}
                canAttach={canUpdate && canAttachFilesToStatus(version.status)}
                canDetach={canUpdate && version.status === "DRAFT"}
                onChanged={refresh}
              />
            </li>
          ))}
        </ul>
      )}

      <ProjectSowVersionFormDrawer
        open={versionEditor.open}
        onOpenChange={(next) => setVersionEditor((prev) => ({ ...prev, open: next }))}
        project={project}
        phases={phasesQuery.data ?? []}
        sowId={sowId}
        version={versionEditor.version}
        basedOn={versionEditor.basedOn}
      />
    </FormDrawer>
  );
};
