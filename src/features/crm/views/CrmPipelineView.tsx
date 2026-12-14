"use client";

import { useState, type DragEvent } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { GripVertical, Plus, Trash2, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataPagination,
  EmptyState,
  ErrorState,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  SettingsSectionPage,
  StatusBadge,
  TruncatedText,
  ViewModeToggle,
  toast,
  useConfirm,
  type ListViewMode,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import {
  CRM_ALL_STAGES,
  CRM_LEAD_NEED_TYPES,
  CRM_NEED_TYPE_TONE,
  CRM_OPEN_STAGES,
  CRM_OPPORTUNITY_TYPES,
  CRM_OPPORTUNITY_TYPE_TONE,
  CRM_STAGE_DEFAULT_PROBABILITY,
  CRM_STAGE_TONE,
  normalizeLeadNeedType,
} from "../constants/crm.constants";
import { CrmKpiCard } from "../components/crm-ui";
import { OpportunityFormDrawer } from "../components/OpportunityFormDrawer";
import {
  CrmOpportunityCardsSkeleton,
  CrmPipelineKanbanSkeleton,
} from "../components/skeletons/CrmPipelineSkeleton";
import { crmKeys, crmQueries, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type {
  CrmOpenPipelineStage,
  CrmOpportunityListItem,
  CrmOpportunityPipelineData,
} from "../types/crm.type";

const COLUMN_TOP_BORDER: Record<CrmOpenPipelineStage, string> = {
  DISCOVERY: "border-t-chart-4",
  EVALUATION: "border-t-chart-5",
  PROPOSAL: "border-t-chart-2",
  NEGOTIATION: "border-t-chart-1",
};

const PIPELINE_PARSERS = {
  view: parseAsStringLiteral(["kanban", "table"] as const).withDefault("kanban"),
  q: parseAsString.withDefault(""),
  stage: parseAsStringLiteral(["", ...CRM_ALL_STAGES] as const).withDefault(""),
  opportunityType: parseAsStringLiteral(["", ...CRM_OPPORTUNITY_TYPES] as const).withDefault(""),
  needDescription: parseAsStringLiteral(["", ...CRM_LEAD_NEED_TYPES] as const).withDefault(""),
  ownerUserId: parseAsInteger,
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export type CrmPipelineMode = "view" | "manage";

export const CrmPipelineView = ({ mode: _mode = "view" }: { mode?: CrmPipelineMode }) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const canUpdateStage = can("CrmOpportunity.Update");
  const detailHref = (id: string | number) => PATHS.CRM.OPPORTUNITY_DETAIL(id);

  const handleDelete = (item: CrmOpportunityListItem) => {
    confirmDestructive({
      title: t("opportunities.deleteTitle"),
      description: t("opportunities.deleteDescription", { name: item.name }),
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const res = await crmService.deleteOpportunity(item.id);
        if (res.result) {
          toast.success(t("opportunities.deleteSuccess"));
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() }),
          ]);
        } else {
          toast.error(res.message || tCommon("errorDescription"));
        }
      },
    });
  };

  const [params, setParams] = useQueryStates(PIPELINE_PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });

  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState({
    stage: params.stage,
    opportunityType: params.opportunityType,
    needDescription: params.needDescription,
    ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
  });

  const [createOpen, setCreateOpen] = useState(false);
  const [draggingItem, setDraggingItem] = useState<{
    id: number;
    stage: CrmOpenPipelineStage;
  } | null>(null);
  const [dropStage, setDropStage] = useState<CrmOpenPipelineStage | null>(null);

  const { owners } = useCrmLookups({ owners: filterOpen || Boolean(params.ownerUserId) });

  const queryParams = {
    q: params.q.trim() || undefined,
    opportunityType: params.opportunityType || undefined,
    needDescription: params.needDescription || undefined,
    ownerUserId: params.ownerUserId ?? undefined,
  };
  const pipelineQueryKey = crmKeys.pipeline(queryParams);
  const pipelineQuery = useQuery({
    ...crmQueries.pipeline(queryParams),
    enabled: params.view === "kanban",
  });
  const listQuery = useQuery({
    ...crmQueries.opportunities({
      ...queryParams,
      stage: params.stage || undefined,
      page: params.page,
      pageSize: params.pageSize,
    }),
    enabled: params.view === "table",
  });
  const data = pipelineQuery.data;
  const listItems = listQuery.data?.items ?? [];
  const listTotal = listQuery.data?.total ?? 0;

  const moveStageMutation = useMutation({
    mutationFn: async ({ id, stage }: { id: number; stage: CrmOpenPipelineStage }) =>
      crmService.updateOpportunityStage(id, {
        stage,
        probability: CRM_STAGE_DEFAULT_PROBABILITY[stage],
      }),
    onMutate: async ({ id, stage }) => {
      await queryClient.cancelQueries({ queryKey: pipelineQueryKey });
      const previous = queryClient.getQueryData<CrmOpportunityPipelineData>(pipelineQueryKey);
      if (previous) {
        let moved: CrmOpportunityListItem | undefined;
        const stripped = previous.columns.map((col) => {
          const found = col.items.find((item) => item.id === id);
          if (found) moved = { ...found, stage, probability: CRM_STAGE_DEFAULT_PROBABILITY[stage] };
          return { ...col, items: col.items.filter((item) => item.id !== id) };
        });
        if (moved) {
          const nextCols = stripped.map((col) => {
            const nextItems = col.stage === stage ? [moved!, ...col.items] : col.items;
            const totalValue = nextItems.reduce((s, x) => s + x.expectedValue, 0);
            const weightedValue = nextItems.reduce(
              (s, x) => s + Math.round((x.expectedValue * x.probability) / 100),
              0,
            );
            return {
              ...col,
              count: nextItems.length,
              totalValue,
              weightedValue,
              items: nextItems,
            };
          });
          queryClient.setQueryData<CrmOpportunityPipelineData>(pipelineQueryKey, {
            ...previous,
            columns: nextCols,
          });
        }
      }
      return { previous };
    },
    onSuccess: (res, _vars, ctx) => {
      if (!res.result) {
        if (ctx?.previous) {
          queryClient.setQueryData(pipelineQueryKey, ctx.previous);
        }
        toast.error(res.message || tCommon("errorDescription"));
      } else {
        toast.success(t("opportunities.stageUpdated"));
      }
      void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(pipelineQueryKey, ctx.previous);
      }
      toast.error(tCommon("errorDescription"));
    },
  });

  const handleDragStart = (
    e: DragEvent,
    item: CrmOpportunityListItem,
    stage: CrmOpenPipelineStage,
  ) => {
    if (!canUpdateStage) return;
    setDraggingItem({ id: item.id, stage });
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(item.id));
  };

  const handleDrop = (e: DragEvent, targetStage: CrmOpenPipelineStage) => {
    e.preventDefault();
    setDropStage(null);
    if (!canUpdateStage) return;
    const rawId = e.dataTransfer.getData("text/plain");
    const id = Number(rawId) || draggingItem?.id;
    setDraggingItem(null);
    if (!id) return;
    const currentCol = data?.columns.find((col) => col.items.some((item) => item.id === id));
    if (currentCol?.stage === targetStage) return;
    moveStageMutation.mutate({ id, stage: targetStage });
  };

  const activeFilterCount =
    (params.opportunityType ? 1 : 0) +
    (params.needDescription ? 1 : 0) +
    (params.ownerUserId ? 1 : 0);

  const openFilterDrawer = () => {
    setDraft({
      stage: params.stage,
      opportunityType: params.opportunityType,
      needDescription: params.needDescription,
      ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
    });
    setFilterOpen(true);
  };

  const applyFilter = () => {
    void setParams({
      stage: draft.stage || null,
      opportunityType: draft.opportunityType || null,
      needDescription: draft.needDescription || null,
      ownerUserId: draft.ownerUserId ? Number(draft.ownerUserId) : null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const resetFilter = () => {
    setDraft({ stage: "", opportunityType: "", needDescription: "", ownerUserId: "" });
    void setParams({
      stage: null,
      opportunityType: null,
      needDescription: null,
      ownerUserId: null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const columnsByStage = CRM_OPEN_STAGES.map((stage) => {
    const existing = data?.columns.find((col) => col.stage === stage);
    return (
      existing ?? {
        stage,
        stageLabel: t(`enums.stage.${stage}`),
        workflowStep: "QUALIFY" as const,
        count: 0,
        totalValue: 0,
        weightedValue: 0,
        items: [],
      }
    );
  });

  const createAction = (
    <Can policy="CrmOpportunity.Create">
      <AppButton variant="default" onClick={() => setCreateOpen(true)}>
        <Plus className="size-4" aria-hidden />
        {t("opportunities.createButton")}
      </AppButton>
    </Can>
  );

  const content = (
    <div className="space-y-6">
      <FilterToolbar
        searchValue={params.q}
        onSearchChange={(q) => void setParams({ q: q || null, page: 1 })}
        searchPlaceholder={t("opportunities.searchPlaceholder")}
        activeFilterCount={activeFilterCount + (params.view === "table" && params.stage ? 1 : 0)}
        onOpenFilter={openFilterDrawer}
        actions={
          <ViewModeToggle
            value={params.view as ListViewMode}
            onChange={(nextMode) => void setParams({ view: nextMode, page: 1 })}
          />
        }
      />

      {params.view === "kanban" && (
        <>
          {pipelineQuery.isLoading && <CrmPipelineKanbanSkeleton />}

          {Boolean(pipelineQuery.error) && (
            <ErrorState error={pipelineQuery.error} onRetry={() => void pipelineQuery.refetch()} />
          )}

          {!pipelineQuery.isLoading && !pipelineQuery.error && Boolean(data) && (
            <div className="space-y-6">
              <section
                aria-label={t("opportunities.kpiAria")}
                className="grid grid-cols-1 gap-4 sm:grid-cols-3"
              >
                <CrmKpiCard
                  label={t("opportunities.kpi.openCount")}
                  value={formatNumber(data!.totalOpenCount)}
                />
                <CrmKpiCard
                  label={t("opportunities.kpi.totalValue")}
                  value={formatVndCurrency(data!.totalPipelineValue)}
                />
                <CrmKpiCard
                  label={t("opportunities.kpi.weightedValue")}
                  value={formatVndCurrency(data!.totalWeightedValue)}
                  metaTone="success"
                />
              </section>

              {data!.totalOpenCount === 0 ? (
                <EmptyState
                  title={t("opportunities.emptyTitle")}
                  description={t("opportunities.emptyDescription")}
                />
              ) : (
                <div
                  className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4"
                  onDragOver={(e) => {
                    const overColumn =
                      e.target instanceof Element && Boolean(e.target.closest("[data-drop-stage]"));
                    if (!overColumn) setDropStage(null);
                  }}
                >
                  {columnsByStage.map((col) => {
                    const isDropTarget = Boolean(
                      canUpdateStage && draggingItem && draggingItem.stage !== col.stage,
                    );
                    const isTarget = isDropTarget && dropStage === col.stage;
                    return (
                      <section
                        key={col.stage}
                        aria-label={col.stageLabel || t(`enums.stage.${col.stage}`)}
                        data-drop-stage={col.stage}
                        onDragOver={(e) => {
                          if (!isDropTarget) {
                            setDropStage(null);
                            return;
                          }
                          e.preventDefault();
                          e.dataTransfer.dropEffect = "move";
                          if (dropStage !== col.stage) setDropStage(col.stage);
                        }}
                        onDrop={(e) => handleDrop(e, col.stage)}
                        className={cn(
                          "border-border bg-card flex min-h-72 flex-col gap-4 rounded-2xl border border-t-4 p-5 shadow-2xs transition-colors",
                          COLUMN_TOP_BORDER[col.stage],
                          isDropTarget && "border-primary/40 border-dashed",
                          isTarget && "ring-primary bg-brand-soft/35 border-solid ring-2",
                        )}
                      >
                        <header className="space-y-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <h2 className="text-foreground text-sm font-bold tracking-tight">
                              {col.stageLabel || t(`enums.stage.${col.stage}`)}
                            </h2>
                            <span className="text-muted-foreground text-xs font-medium tabular-nums">
                              {t("opportunities.dealsCount", { count: formatNumber(col.count) })}
                            </span>
                          </div>
                          <p className="text-foreground text-2xl font-extrabold tabular-nums">
                            {formatVndCurrency(col.totalValue)}
                          </p>
                          <p className="text-muted-foreground text-xs tabular-nums">
                            {t("opportunities.weightedShort", {
                              value: formatVndCurrency(col.weightedValue),
                            })}
                          </p>
                        </header>

                        <div className="flex flex-1 flex-col gap-2.5">
                          {col.items.map((item) => (
                            <article
                              key={item.id}
                              draggable={canUpdateStage}
                              onDragStart={(e) => handleDragStart(e, item, col.stage)}
                              onDragEnd={() => {
                                setDraggingItem(null);
                                setDropStage(null);
                              }}
                              onClick={() => router.push(detailHref(item.id))}
                              className={cn(
                                "bg-muted/45 hover:bg-muted/75 space-y-2 rounded-xl p-3.5 transition-colors",
                                canUpdateStage
                                  ? "cursor-grab active:cursor-grabbing"
                                  : "cursor-pointer",
                                draggingItem?.id === item.id && "opacity-50",
                                isDropTarget && "pointer-events-none",
                              )}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <TruncatedText
                                  text={item.name}
                                  lines={2}
                                  className="text-foreground text-sm leading-snug font-semibold"
                                />
                                <div className="flex shrink-0 items-center gap-1">
                                  <Can policy="CrmOpportunity.Delete">
                                    <button
                                      type="button"
                                      aria-label={tCommon("delete")}
                                      title={tCommon("delete")}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(item);
                                      }}
                                      className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:ring-ring inline-flex size-6 items-center justify-center rounded-md transition-colors outline-none focus-visible:ring-2"
                                    >
                                      <Trash2 className="size-3.5" aria-hidden />
                                    </button>
                                  </Can>
                                  {canUpdateStage && (
                                    <GripVertical
                                      className="text-muted-foreground size-4 shrink-0"
                                      aria-hidden
                                    />
                                  )}
                                </div>
                              </div>

                              <p className="text-muted-foreground text-xs font-medium tabular-nums">
                                {formatVndCurrency(item.expectedValue)} ·{" "}
                                {t("opportunities.probabilityShort", { value: item.probability })}
                              </p>

                              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
                                <span className="text-muted-foreground inline-flex min-w-0 items-center gap-1">
                                  <User className="size-3 shrink-0" aria-hidden />
                                  <TruncatedText text={item.ownerName || "—"} lines={1} />
                                </span>
                                <div className="flex flex-wrap items-center justify-end gap-1.5">
                                  {(() => {
                                    const need = normalizeLeadNeedType(item.needDescription);
                                    const needLabel =
                                      item.needDescriptionLabel ||
                                      (need ? t(`enums.leadNeed.${need}`) : null);
                                    return needLabel ? (
                                      <StatusBadge
                                        tone={need ? CRM_NEED_TYPE_TONE[need] : "neutral"}
                                        className="max-w-full min-w-0"
                                      >
                                        <TruncatedText text={needLabel} lines={1} />
                                      </StatusBadge>
                                    ) : null;
                                  })()}
                                  <StatusBadge
                                    tone={CRM_OPPORTUNITY_TYPE_TONE[item.opportunityType]}
                                  >
                                    {t(`enums.opportunityType.${item.opportunityType}`)}
                                  </StatusBadge>
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {params.view === "table" && (
        <>
          {listQuery.isLoading && <CrmOpportunityCardsSkeleton />}

          {Boolean(listQuery.error) && (
            <ErrorState error={listQuery.error} onRetry={() => void listQuery.refetch()} />
          )}

          {!listQuery.isLoading && !listQuery.error && listItems.length === 0 && (
            <EmptyState
              title={t("opportunities.emptyTitle")}
              description={t("opportunities.emptyDescription")}
            />
          )}

          {!listQuery.isLoading && !listQuery.error && listItems.length > 0 && (
            <div className="space-y-5">
              <section
                aria-label={t("opportunities.title")}
                className="grid grid-cols-1 gap-4 lg:grid-cols-2"
              >
                {listItems.map((item) => {
                  const need = normalizeLeadNeedType(item.needDescription);
                  const needLabel =
                    item.needDescriptionLabel || (need ? t(`enums.leadNeed.${need}`) : null);

                  return (
                    <div
                      key={item.id}
                      className="border-border bg-card hover:border-primary/40 hover:bg-muted/30 w-full space-y-3 overflow-hidden rounded-2xl border p-5 shadow-2xs transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => router.push(detailHref(item.id))}
                          className="focus-visible:ring-ring min-w-0 flex-1 cursor-pointer space-y-0.5 text-left outline-none focus-visible:ring-2"
                        >
                          <p className="text-muted-foreground font-mono text-xs">{item.code}</p>
                          <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                            {item.name}
                          </h3>
                          <p className="text-muted-foreground text-xs">
                            {item.partnerName || item.leadCompanyName || "—"}
                          </p>
                        </button>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <StatusBadge tone={CRM_STAGE_TONE[item.stage]}>
                            {item.stageLabel || t(`enums.stage.${item.stage}`)}
                          </StatusBadge>
                          <Can policy="CrmOpportunity.Delete">
                            <AppButton
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(item)}
                            >
                              <Trash2 className="size-3.5" aria-hidden />
                              {tCommon("delete")}
                            </AppButton>
                          </Can>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <StatusBadge tone={CRM_OPPORTUNITY_TYPE_TONE[item.opportunityType]}>
                          {t(`enums.opportunityType.${item.opportunityType}`)}
                        </StatusBadge>
                        {needLabel && (
                          <StatusBadge
                            tone={need ? CRM_NEED_TYPE_TONE[need] : "neutral"}
                            className="max-w-full min-w-0"
                          >
                            <TruncatedText text={needLabel} lines={1} />
                          </StatusBadge>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => router.push(detailHref(item.id))}
                        className="focus-visible:ring-ring w-full cursor-pointer text-left outline-none focus-visible:ring-2"
                      >
                        <dl className="border-border/70 grid grid-cols-3 gap-3 border-t pt-3 text-xs">
                          <div className="space-y-0.5">
                            <dt className="text-muted-foreground">
                              {t("opportunities.fields.expectedValue")}
                            </dt>
                            <dd className="text-foreground text-sm font-extrabold tabular-nums">
                              {formatVndCurrency(item.expectedValue)}
                            </dd>
                          </div>
                          <div className="space-y-0.5">
                            <dt className="text-muted-foreground">
                              {t("opportunities.fields.probability")}
                            </dt>
                            <dd className="text-foreground text-sm font-semibold tabular-nums">
                              {item.probability}%
                            </dd>
                          </div>
                          <div className="min-w-0 space-y-0.5">
                            <dt className="text-muted-foreground">{t("leads.fields.owner")}</dt>
                            <dd className="text-foreground font-semibold">
                              <TruncatedText text={item.ownerName || "—"} lines={1} />
                            </dd>
                          </div>
                        </dl>
                      </button>
                    </div>
                  );
                })}
              </section>

              <DataPagination
                page={params.page}
                pageSize={params.pageSize}
                total={listTotal}
                onPageChange={(page) => void setParams({ page })}
                onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
              />
            </div>
          )}
        </>
      )}
    </div>
  );

  return (
    <>
      <SettingsSectionPage subtitle={t("opportunities.subtitle")} actions={createAction}>
        <div className="space-y-5">{content}</div>
      </SettingsSectionPage>

      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title={t("opportunities.filterTitle")}
        hasActiveDraft={Boolean(
          draft.stage || draft.opportunityType || draft.needDescription || draft.ownerUserId,
        )}
        onApply={applyFilter}
        onClear={resetFilter}
      >
        <div className="space-y-5">
          {params.view === "table" && (
            <FilterSelect
              label={t("opportunities.fields.stage")}
              value={draft.stage}
              onChange={(val) =>
                setDraft((prev) => ({
                  ...prev,
                  stage: val as typeof prev.stage,
                }))
              }
              allLabel={t("common.all")}
              options={CRM_ALL_STAGES.map((stage) => ({
                value: stage,
                label: t(`enums.stage.${stage}`),
              }))}
            />
          )}

          <FilterSelect
            label={t("opportunities.fields.type")}
            value={draft.opportunityType}
            onChange={(val) =>
              setDraft((prev) => ({
                ...prev,
                opportunityType: val as typeof prev.opportunityType,
              }))
            }
            allLabel={t("common.all")}
            options={CRM_OPPORTUNITY_TYPES.map((value) => ({
              value,
              label: t(`enums.opportunityType.${value}`),
            }))}
          />
          <FilterSelect
            label={t("leads.fields.needDescription")}
            value={draft.needDescription}
            onChange={(val) =>
              setDraft((prev) => ({
                ...prev,
                needDescription: val as typeof prev.needDescription,
              }))
            }
            allLabel={t("common.all")}
            options={CRM_LEAD_NEED_TYPES.map((value) => ({
              value,
              label: t(`enums.leadNeed.${value}`),
            }))}
          />
          {owners.length > 0 && (
            <FilterSelect
              label={t("leads.fields.owner")}
              value={draft.ownerUserId}
              onChange={(val) => setDraft((prev) => ({ ...prev, ownerUserId: val }))}
              allLabel={t("common.all")}
              options={owners.map((item) => ({ value: String(item.id), label: item.label }))}
            />
          )}
        </div>
      </FilterDrawer>

      <OpportunityFormDrawer open={createOpen} onOpenChange={setCreateOpen} />
    </>
  );
};
