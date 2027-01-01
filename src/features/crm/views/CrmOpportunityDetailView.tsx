"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BriefcaseBusiness,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Contact,
  UserRound,
  FileText,
  Layers,
  Pencil,
  Trash2,
  XCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  Page,
  SectionCard,
  StatusBadge,
  toast,
  useConfirm,
} from "@/shared/components";
import { CompanyContactList } from "@/features/partners";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import {
  CRM_NEED_TYPE_TONE,
  CRM_OPEN_STAGES,
  CRM_OPPORTUNITY_TYPE_TONE,
  CRM_PROGRESS_STEPS,
  CRM_STAGE_DEFAULT_PROBABILITY,
  CRM_STAGE_TONE,
  normalizeCrmStage,
  normalizeLeadNeedType,
  resolveCrmProgressStepIndex,
} from "../constants/crm.constants";
import { CrmKeyValueList, CrmKpiCard, CrmMissingRecord, formatCrmDate } from "../components/crm-ui";
import { OpportunityCloseDrawer } from "../components/OpportunityCloseDrawer";
import { OpportunityDatesDrawer } from "../components/OpportunityDatesDrawer";
import { OpportunityFormDrawer } from "../components/OpportunityFormDrawer";
import { OpportunityRenameDrawer } from "../components/OpportunityRenameDrawer";
import { CrmOpportunityDetailPageSkeleton } from "../components/skeletons/CrmOpportunityDetailSkeleton";
import { crmKeys, crmQueries } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmOpenPipelineStage } from "../types/crm.type";

export type CrmOpportunityDetailMode = "view" | "manage";

export const CrmOpportunityDetailView = ({
  id,
  mode = "view",
  won = false,
}: {
  id: string;
  mode?: CrmOpportunityDetailMode;
  won?: boolean;
}) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const canManage = mode === "manage";
  const listHref = canManage ? PATHS.OPPORTUNITIES.ROOT : PATHS.CRM.OPPORTUNITIES;
  const backHref = won ? PATHS.CRM.CLOSED_WON : listHref;

  const [editOpen, setEditOpen] = useState(false);
  const [datesOpen, setDatesOpen] = useState(false);
  const [closeMode, setCloseMode] = useState<"won" | "lost" | null>(null);

  const detailQuery = useQuery(crmQueries.opportunityDetail(id));
  const opty = detailQuery.data;

  const canReadList = can("CrmOpportunity.ReadAll");
  const breadcrumb = [
    ...(can("CrmAnalytics.FunnelRead")
      ? [{ label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT }]
      : []),
    ...(canReadList
      ? [
          {
            label: won ? t("opportunities.closedWonTitle") : t("subNav.opportunities"),
            href: backHref,
          },
        ]
      : []),
    { label: opty?.name ?? id },
  ];

  const stageMutation = useMutation({
    mutationFn: (stage: CrmOpenPipelineStage) =>
      crmService.updateOpportunityStage(id, {
        stage,
        probability: CRM_STAGE_DEFAULT_PROBABILITY[stage],
      }),
    onSuccess: (res) => {
      if (res.result) {
        toast.success(t("opportunities.stageUpdated"));
        void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
        void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
      } else {
        toast.error(res.message || tCommon("errorDescription"));
      }
    },
  });

  if (detailQuery.isLoading) {
    return <CrmOpportunityDetailPageSkeleton manage={canManage} />;
  }

  if (detailQuery.error) {
    return (
      <Page
        title={t("opportunities.detailTitle")}
        titleIcon={BriefcaseBusiness}
        breadcrumb={breadcrumb}
      >
        <ErrorState error={detailQuery.error} onRetry={() => void detailQuery.refetch()} />
      </Page>
    );
  }

  if (!opty) {
    return (
      <Page
        title={t("opportunities.detailTitle")}
        titleIcon={BriefcaseBusiness}
        breadcrumb={breadcrumb}
      >
        <CrmMissingRecord
          backHref={canReadList ? backHref : undefined}
          backLabel={canReadList ? t("opportunities.backToList") : undefined}
        />
      </Page>
    );
  }

  const stage = normalizeCrmStage(opty.stage);
  const isClosed = stage === "CLOSED_WON" || stage === "CLOSED_LOST";
  // BE `PATCH /dates` nhận CrmOpportunity.Update HOẶC CrmOpportunity.Close, ở mọi giai đoạn.
  const canEditDates = canManage && (can("CrmOpportunity.Update") || can("CrmOpportunity.Close"));
  const currentStepIdx = resolveCrmProgressStepIndex(stage);
  const normalizedNeed = normalizeLeadNeedType(opty.needDescription);
  const needLabel = normalizedNeed
    ? t(`enums.leadNeed.${normalizedNeed}`)
    : opty.needDescriptionLabel || null;

  const handleDelete = () => {
    confirmDestructive({
      title: t("opportunities.deleteTitle"),
      description: t("opportunities.deleteDescription", { name: opty.name }),
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const res = await crmService.deleteOpportunity(opty.id);
        if (res.result) {
          toast.success(t("opportunities.deleteSuccess"));
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() }),
          ]);
          if (canReadList) router.push(listHref);
        } else {
          toast.error(res.message || tCommon("errorDescription"));
        }
      },
    });
  };

  return (
    <Page
      title={opty.name}
      subtitle={opty.partnerName || opty.leadCompanyName || undefined}
      titleIcon={BriefcaseBusiness}
      breadcrumb={breadcrumb}
      actions={
        canManage &&
        (can("CrmOpportunity.Delete") ||
          can("CrmOpportunity.Update") ||
          (!isClosed && can("CrmOpportunity.Close")) ||
          canEditDates) && (
          <div className="flex flex-wrap items-center gap-2">
            {canEditDates && (
              <AppButton variant="outline" onClick={() => setDatesOpen(true)}>
                <CalendarClock className="size-4" aria-hidden />
                {t("opportunities.editDatesButton")}
              </AppButton>
            )}
            {canManage && (
              <Can policy="CrmOpportunity.Delete">
                <AppButton variant="outline" onClick={handleDelete}>
                  <Trash2 className="size-4" aria-hidden />
                  {tCommon("delete")}
                </AppButton>
              </Can>
            )}
            {isClosed && (
              <Can policy="CrmOpportunity.Update">
                <AppButton variant="outline" onClick={() => setEditOpen(true)}>
                  <Pencil className="size-4" aria-hidden />
                  {t("opportunities.renameButton")}
                </AppButton>
              </Can>
            )}
            {!isClosed && (
              <>
                {canManage && (
                  <Can policy="CrmOpportunity.Update">
                    <AppButton variant="outline" onClick={() => setEditOpen(true)}>
                      <Pencil className="size-4" aria-hidden />
                      {tCommon("edit")}
                    </AppButton>
                  </Can>
                )}
                <Can policy="CrmOpportunity.Close">
                  <AppButton variant="outline" onClick={() => setCloseMode("lost")}>
                    <XCircle className="size-4" aria-hidden />
                    {t("opportunities.closeLostButton")}
                  </AppButton>
                  <AppButton variant="default" onClick={() => setCloseMode("won")}>
                    <CheckCircle2 className="size-4" aria-hidden />
                    {t("opportunities.closeWonButton")}
                  </AppButton>
                </Can>
              </>
            )}
          </div>
        )
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <CrmKpiCard
            label={t("opportunities.fields.expectedValue")}
            value={formatVndCurrency(opty.finalValue ?? opty.expectedValue)}
          />
          <CrmKpiCard
            label={t("opportunities.fields.probability")}
            value={`${opty.probability}%`}
          />
          <CrmKpiCard
            label={t("opportunities.fields.stage")}
            value={t(`enums.stage.${stage}`)}
            textValue
          />
          <CrmKpiCard
            label={t("leads.fields.owner")}
            value={
              formatUserDisplayName({
                fullName: opty.ownerName,
                salutation: opty.ownerSalutation,
              }) || "—"
            }
            textValue
          />
        </div>

        <SectionCard title={t("opportunities.workflowTitle")} titleIcon={BriefcaseBusiness}>
          <div className="space-y-5">
            <div className="relative">
              <div
                aria-hidden
                className="bg-muted absolute top-5 right-[10%] left-[10%] hidden h-1 overflow-hidden rounded-full md:block"
              >
                <div
                  className="bg-success h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${
                      stage === "CLOSED_WON"
                        ? 100
                        : stage === "CLOSED_LOST"
                          ? 0
                          : (Math.max(0, currentStepIdx) / (CRM_PROGRESS_STEPS.length - 1)) * 100
                    }%`,
                  }}
                />
              </div>

              <ol className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {CRM_PROGRESS_STEPS.map((step, idx) => {
                  const isDone =
                    stage === "CLOSED_WON" ||
                    (stage !== "CLOSED_LOST" && currentStepIdx >= 0 && idx < currentStepIdx);
                  const isCurrent =
                    stage !== "CLOSED_WON" && stage !== "CLOSED_LOST" && idx === currentStepIdx;
                  const stepLabel =
                    step === "CONTRACT"
                      ? t("enums.workflowStep.CONTRACT")
                      : t(`enums.stage.${step}`);
                  return (
                    <li
                      key={step}
                      aria-current={isCurrent ? "step" : undefined}
                      className="flex flex-col items-center gap-2 px-2 py-1 text-center"
                    >
                      <span
                        className={cn(
                          "flex size-10 items-center justify-center rounded-full text-sm font-bold tabular-nums transition-all duration-300 ease-out",
                          isDone && "bg-success text-primary-foreground shadow-xs",
                          isCurrent &&
                            "bg-primary text-primary-foreground ring-primary/20 scale-110 shadow-sm ring-4",
                          !isDone && !isCurrent && "bg-muted text-muted-foreground",
                        )}
                      >
                        {isDone ? <Check aria-hidden className="size-4" /> : idx + 1}
                      </span>
                      <span
                        className={cn(
                          "text-sm font-semibold transition-colors",
                          !isDone && !isCurrent ? "text-muted-foreground" : "text-foreground",
                        )}
                      >
                        {stepLabel}
                      </span>
                      <span
                        className={cn(
                          "text-xs font-medium",
                          isDone && "text-success",
                          isCurrent && "text-primary",
                          !isDone && !isCurrent && "text-muted-foreground",
                        )}
                      >
                        {isDone
                          ? t("opportunities.stepStatus.done")
                          : isCurrent
                            ? t("opportunities.stepStatus.current")
                            : t("opportunities.stepStatus.upcoming")}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            {!isClosed && canManage && can("CrmOpportunity.Update") && (
              <div className="border-border/70 flex flex-wrap items-center gap-2 border-t pt-4">
                <span className="text-muted-foreground mr-1 text-xs font-medium">
                  {t("opportunities.quickMoveStage")}:
                </span>
                {CRM_OPEN_STAGES.map((openStage) => (
                  <AppButton
                    key={openStage}
                    size="sm"
                    variant={stage === openStage ? "default" : "outline"}
                    disabled={stage === openStage || stageMutation.isPending}
                    onClick={() => stageMutation.mutate(openStage)}
                  >
                    {t(`enums.stage.${openStage}`)}
                  </AppButton>
                ))}
              </div>
            )}

            {opty.stage === "CLOSED_LOST" && Boolean(opty.lostReason) && (
              <div className="border-destructive/30 bg-destructive/10 text-destructive rounded-xl border px-4 py-3 text-sm">
                <span className="font-semibold">{t("opportunities.fields.lostReason")}: </span>
                {opty.lostReason}
              </div>
            )}
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <SectionCard title={t("opportunities.infoSection")} titleIcon={FileText}>
            <CrmKeyValueList
              rows={[
                {
                  label: t("opportunities.fields.stage"),
                  value: (
                    <StatusBadge tone={CRM_STAGE_TONE[stage]} className="whitespace-nowrap">
                      {t(`enums.stage.${stage}`)}
                    </StatusBadge>
                  ),
                },
                {
                  label: t("opportunities.fields.type"),
                  value: (
                    <StatusBadge tone={CRM_OPPORTUNITY_TYPE_TONE[opty.opportunityType]}>
                      {t(`enums.opportunityType.${opty.opportunityType}`)}
                    </StatusBadge>
                  ),
                },
                {
                  label: t("leads.fields.needDescription"),
                  value: needLabel ? (
                    <StatusBadge
                      tone={normalizedNeed ? CRM_NEED_TYPE_TONE[normalizedNeed] : "neutral"}
                    >
                      {needLabel}
                    </StatusBadge>
                  ) : (
                    "—"
                  ),
                },
                {
                  label: t("opportunities.fields.expectedValue"),
                  value: formatVndCurrency(opty.expectedValue),
                },
                {
                  label: t("opportunities.fields.weightedValue"),
                  value: formatVndCurrency(opty.weightedValue),
                },
                { label: t("opportunities.fields.probability"), value: `${opty.probability}%` },
                ...(opty.finalValue !== null && opty.finalValue !== undefined
                  ? [
                      {
                        label: t("opportunities.fields.finalValue"),
                        value: formatVndCurrency(opty.finalValue),
                      },
                    ]
                  : []),
                {
                  label: t("opportunities.fields.createdAtOpty"),
                  value: formatCrmDate(opty.createdAt),
                },
                {
                  label: t("opportunities.fields.expectedCloseDate"),
                  value: formatCrmDate(opty.expectedCloseDate),
                },
                ...(opty.closedAt
                  ? [
                      {
                        label: t("opportunities.fields.closedAt"),
                        value: formatCrmDate(opty.closedAt),
                      },
                    ]
                  : []),
                {
                  label: t("opportunities.fields.customerOrLead"),
                  value:
                    opty.partnerId && opty.partnerName ? (
                      canManage && can("CrmCustomer.Read") ? (
                        <Link
                          href={PATHS.CRM.CUSTOMER_DETAIL(opty.partnerId)}
                          className="text-primary hover:underline"
                        >
                          {opty.partnerName}
                        </Link>
                      ) : (
                        opty.partnerName
                      )
                    ) : (
                      opty.leadCompanyName || "—"
                    ),
                },
                {
                  label: t("opportunities.fields.project"),
                  value:
                    opty.projectId && opty.projectName ? (
                      canManage && can("Project.Read") ? (
                        <Link
                          href={PATHS.PROJECTS.DETAIL(opty.projectId)}
                          className="text-primary hover:underline"
                        >
                          {opty.projectName}
                        </Link>
                      ) : (
                        opty.projectName
                      )
                    ) : (
                      "—"
                    ),
                },
                {
                  label: t("leads.fields.owner"),
                  value:
                    formatUserDisplayName({
                      fullName: opty.ownerName,
                      salutation: opty.ownerSalutation,
                    }) || "—",
                },
                { label: t("leads.fields.notes"), value: opty.notes || "—" },
              ]}
            />
          </SectionCard>

          <SectionCard title={t("opportunities.stageHistoryTitle")} titleIcon={Clock}>
            {opty.stageHistories.length === 0 ? (
              <p className="text-muted-foreground text-sm">{t("opportunities.noStageHistory")}</p>
            ) : (
              <ol className="divide-border divide-y">
                {opty.stageHistories.map((entry, idx) => {
                  const rawStageKey = entry.toStage ?? entry.stage;
                  const historyStage = rawStageKey ? normalizeCrmStage(rawStageKey) : null;
                  return (
                    <li key={entry.id ?? idx} className="space-y-1 py-3 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {historyStage ? (
                          <StatusBadge
                            tone={CRM_STAGE_TONE[historyStage]}
                            className="whitespace-nowrap"
                          >
                            {t(`enums.stage.${historyStage}`)}
                          </StatusBadge>
                        ) : (
                          <span className="text-foreground text-xs font-semibold">
                            {entry.stageLabel || "—"}
                          </span>
                        )}
                        <span className="text-muted-foreground text-xs tabular-nums">
                          {formatCrmDate(entry.changedAt ?? entry.createdAt)}
                        </span>
                      </div>
                      {Boolean(entry.notes) && (
                        <p className="text-foreground text-xs leading-relaxed">{entry.notes}</p>
                      )}
                      {Boolean(entry.changedByName) && (
                        <p className="text-muted-foreground text-xs">{entry.changedByName}</p>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </SectionCard>
        </div>

        <SectionCard title={t("leads.representativeSection")} titleIcon={UserRound}>
          <CrmKeyValueList
            rows={[
              {
                label: t("customers.fields.representativeName"),
                value: opty.representativeName || "—",
              },
            ]}
          />
        </SectionCard>

        <section className="space-y-4" aria-label={t("leads.companyContactsSection")}>
          <h2 className="text-foreground flex items-center gap-2 text-sm font-semibold">
            <Contact aria-hidden className="text-primary size-4" />
            {t("leads.companyContactsSection")}
          </h2>
          <CompanyContactList contacts={opty.contacts ?? []} />
        </section>

        {Boolean(opty.saasSubscriptionId || opty.saasProductName) && (
          <SectionCard title={t("opportunities.saasSection")} titleIcon={Layers}>
            <CrmKeyValueList
              rows={[
                {
                  label: t("opportunities.fields.saasProduct"),
                  value: opty.saasProductName || "—",
                },
                {
                  label: t("opportunities.fields.saasCategory"),
                  value: opty.saasCategoryName || "—",
                },
                {
                  label: t("opportunities.fields.saasSubscription"),
                  value: opty.saasSubscriptionId ? `#${opty.saasSubscriptionId}` : "—",
                },
              ]}
            />
          </SectionCard>
        )}
      </div>

      {canManage &&
        (isClosed ? (
          <OpportunityRenameDrawer open={editOpen} onOpenChange={setEditOpen} opportunity={opty} />
        ) : (
          <OpportunityFormDrawer open={editOpen} onOpenChange={setEditOpen} opportunity={opty} />
        ))}
      {canEditDates && (
        <OpportunityDatesDrawer open={datesOpen} onOpenChange={setDatesOpen} opportunity={opty} />
      )}
      {canManage && (
        <OpportunityCloseDrawer
          mode={closeMode}
          onClose={() => setCloseMode(null)}
          opportunity={opty}
        />
      )}
    </Page>
  );
};
