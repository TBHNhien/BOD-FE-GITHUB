"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BadgeCheck, ClipboardList, Paperclip, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  EmptyState,
  ErrorState,
  Skeleton,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { ProjectDossierPermissions } from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import { toSowConfirmPayload } from "../schemas/project-dossier.schema";
import { confirmSowVersion } from "../services/project-dossier.service";
import type { ProjectDetail } from "../types/project.type";
import type { ProjectSow, SowVersion } from "../types/project-dossier.type";
import {
  DOSSIER_LIST_PARAMS,
  DOSSIER_STATUS_TONE,
  getCurrentSowVersion,
  getPendingSowVersion,
  phaseLabelMap,
  sowDisplayName,
  sowDisplayNumber,
  sowScopeLabel,
  sowVersionStatus,
} from "../utils/project-dossier.utils";
import { EM_DASH } from "../utils/project.metrics";
import { ProjectSignDrawer } from "./ProjectSignDrawer";
import { ProjectSowFormDrawer } from "./ProjectSowFormDrawer";
import { ProjectSowVersionsDrawer } from "./ProjectSowVersionsDrawer";

interface SowConfirmTarget {
  sow: ProjectSow;
  version: SowVersion;
}

export const ProjectSowsTab = ({
  project,
  permissions,
}: {
  project: ProjectDetail;
  permissions: ProjectDossierPermissions;
}) => {
  const t = useTranslations("projects.sows");
  const tDossier = useTranslations("projects.dossier");
  const projectId = String(project.id);
  const { canUpdate, canConfirm } = permissions;

  const query = useQuery(projectQueries.sows(projectId, DOSSIER_LIST_PARAMS));
  const phasesQuery = useQuery(projectQueries.phases(projectId));
  const [creating, setCreating] = useState(false);
  const [versionsSowId, setVersionsSowId] = useState<number | null>(null);
  const [confirmTarget, setConfirmTarget] = useState<SowConfirmTarget | null>(null);

  if (query.isPending) {
    return <Skeleton className="h-48 w-full rounded-2xl" />;
  }

  if (query.isError) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const phases = phasesQuery.data ?? [];
  const phaseLabels = phaseLabelMap(phases);
  const sows = query.data.items;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ClipboardList className="text-primary size-5" />
          <h3 className="text-foreground text-base font-bold">{t("listTitle")}</h3>
        </div>
        {canUpdate && (
          <AppButton
            type="button"
            leftIcon={<Plus className="size-4" />}
            onClick={() => setCreating(true)}
          >
            {t("add")}
          </AppButton>
        )}
      </div>

      {sows.length === 0 ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {sows.map((sow) => {
            const current = getCurrentSowVersion(sow);
            const pending = getPendingSowVersion(sow);
            const shown = current ?? pending;
            const scope = sowScopeLabel(sow, phaseLabels, t("wholeProject"));
            const summary = shown?.scopeText ?? shown?.scopeSummary ?? null;
            const missingSignedCopy = current?.missingSignedCopy === true;
            return (
              <li
                key={sow.id}
                className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="text-muted-foreground font-mono text-xs font-semibold">
                      {sowDisplayNumber(sow) || t("autoNumber")}
                    </p>
                    <h4 className="text-foreground text-base font-bold">{sowDisplayName(sow)}</h4>
                  </div>
                  {shown !== null && (
                    <StatusBadge
                      tone={DOSSIER_STATUS_TONE[sowVersionStatus(shown)]}
                      className="whitespace-nowrap"
                    >
                      {tDossier(`status.${sowVersionStatus(shown)}`)}
                    </StatusBadge>
                  )}
                </div>

                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-muted-foreground font-medium">{t("currentVersion")}</dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {current === null
                        ? t("noConfirmedYet")
                        : t("versionLabel", { number: current.versionNumber })}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">{t("scope")}</dt>
                    <dd className="text-foreground font-semibold">{scope}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">{t("plannedStartDate")}</dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {formatDisplayDate(current?.plannedStartDate) || EM_DASH}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground font-medium">{t("confirmedDate")}</dt>
                    <dd className="text-foreground font-semibold tabular-nums">
                      {formatDisplayDate(current?.confirmationDate ?? current?.confirmedDate) ||
                        EM_DASH}
                    </dd>
                  </div>
                </dl>

                {Boolean(summary) && (
                  <TruncatedText
                    text={summary ?? ""}
                    lines={2}
                    className="text-muted-foreground text-xs"
                  />
                )}

                {missingSignedCopy && (
                  <div>
                    <StatusBadge tone="warning" className="whitespace-nowrap">
                      {tDossier("missingSignedCopy")}
                    </StatusBadge>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {canConfirm && pending !== null && (
                    <AppButton
                      type="button"
                      size="sm"
                      variant="outline"
                      leftIcon={<BadgeCheck className="size-3.5" />}
                      onClick={() => setConfirmTarget({ sow, version: pending })}
                    >
                      {t("confirm", { number: pending.versionNumber })}
                    </AppButton>
                  )}
                  <AppButton
                    type="button"
                    size="sm"
                    variant="outline"
                    leftIcon={<Paperclip className="size-3.5" />}
                    onClick={() => setVersionsSowId(sow.id)}
                  >
                    {t("versionsButton")}
                  </AppButton>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ProjectSowFormDrawer
        open={creating}
        onOpenChange={setCreating}
        project={project}
        phases={phases}
      />

      <ProjectSowVersionsDrawer
        open={versionsSowId !== null}
        onOpenChange={(open) => {
          if (!open) setVersionsSowId(null);
        }}
        project={project}
        sowId={versionsSowId}
        permissions={permissions}
        onConfirmVersion={(sowId, version) => {
          const sow = sows.find((item) => item.id === sowId);
          if (sow) setConfirmTarget({ sow, version });
        }}
      />

      <ProjectSignDrawer
        open={confirmTarget !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmTarget(null);
        }}
        projectId={projectId}
        mode="confirm"
        title={t("confirmTitle")}
        description={
          confirmTarget
            ? `${sowDisplayNumber(confirmTarget.sow) || t("autoNumber")} · ${t("versionLabel", { number: confirmTarget.version.versionNumber })}`
            : undefined
        }
        submitLabel={t("confirmTitle")}
        successMessage={t("confirmedSuccess")}
        onSubmit={(values) =>
          confirmSowVersion(
            projectId,
            confirmTarget?.sow.id ?? 0,
            confirmTarget?.version.id ?? 0,
            toSowConfirmPayload(values, project.projectRevision ?? 0),
          )
        }
      />
    </div>
  );
};
