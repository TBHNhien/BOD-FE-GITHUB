"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { CalendarCheck2, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  Page,
  DataPagination,
  EmptyState,
  ErrorState,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  SettingsSectionPage,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  CRM_LEAD_NEED_TYPES,
  CRM_NEED_TYPE_TONE,
  CRM_OPPORTUNITY_TYPES,
  normalizeLeadNeedType,
} from "../constants/crm.constants";
import {
  CrmCardFooter,
  CrmCardHeading,
  CrmCardValue,
  getCardRevealStyle,
} from "../components/CrmListCardParts";
import { formatCrmDate } from "../components/crm-ui";
import { CrmClosedWonCardsSkeleton } from "../components/skeletons/CrmClosedWonListSkeleton";
import { crmQueries, useCrmLookups } from "../queries/crm.queries";

const LIST_PARSERS = {
  q: parseAsString.withDefault(""),
  opportunityType: parseAsStringLiteral(["", ...CRM_OPPORTUNITY_TYPES] as const).withDefault(""),
  needDescription: parseAsStringLiteral(["", ...CRM_LEAD_NEED_TYPES] as const).withDefault(""),
  ownerUserId: parseAsInteger,
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const CrmClosedWonListView = ({ mode = "view" }: { mode?: "view" | "manage" }) => {
  const canManage = mode === "manage";
  const ListPage = canManage ? SettingsSectionPage : Page;
  const t = useTranslations("crm");
  const router = useRouter();
  const { can } = usePermissions();
  const canReadDetail = can("CrmOpportunity.Read");
  const [params, setParams] = useQueryStates(LIST_PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState({
    opportunityType: params.opportunityType,
    needDescription: params.needDescription,
    ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
  });
  const { owners } = useCrmLookups({ owners: filterOpen || Boolean(params.ownerUserId) });
  const opportunitiesQuery = useQuery({
    ...crmQueries.opportunities({
      stage: "CLOSED_WON",
      q: params.q.trim() || undefined,
      opportunityType: params.opportunityType || undefined,
      needDescription: params.needDescription || undefined,
      ownerUserId: params.ownerUserId ?? undefined,
      page: params.page,
      pageSize: params.pageSize,
    }),
    enabled: can("CrmOpportunity.ReadAll"),
  });
  const items = opportunitiesQuery.data?.items ?? [];
  const total = opportunitiesQuery.data?.total ?? 0;
  const activeFilterCount =
    (params.opportunityType ? 1 : 0) +
    (params.needDescription ? 1 : 0) +
    (params.ownerUserId ? 1 : 0);

  const openFilterDrawer = () => {
    setDraft({
      opportunityType: params.opportunityType,
      needDescription: params.needDescription,
      ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
    });
    setFilterOpen(true);
  };
  const applyFilter = () => {
    void setParams({
      opportunityType: draft.opportunityType || null,
      needDescription: draft.needDescription || null,
      ownerUserId: draft.ownerUserId ? Number(draft.ownerUserId) : null,
      page: 1,
    });
    setFilterOpen(false);
  };
  const resetFilter = () => {
    setDraft({ opportunityType: "", needDescription: "", ownerUserId: "" });
    void setParams({ opportunityType: null, needDescription: null, ownerUserId: null, page: 1 });
    setFilterOpen(false);
  };

  return (
    <>
      <ListPage title={t("opportunities.closedWonTitle")} titleIcon={CheckCircle2}>
        <div className="space-y-6">
          <FilterToolbar
            searchValue={params.q}
            onSearchChange={(q) => void setParams({ q: q || null, page: 1 })}
            searchPlaceholder={t("opportunities.searchPlaceholder")}
            activeFilterCount={activeFilterCount}
            onOpenFilter={openFilterDrawer}
          />
          {opportunitiesQuery.isLoading && <CrmClosedWonCardsSkeleton />}
          {Boolean(opportunitiesQuery.error) && (
            <ErrorState
              error={opportunitiesQuery.error}
              onRetry={() => void opportunitiesQuery.refetch()}
            />
          )}
          {!opportunitiesQuery.isLoading && !opportunitiesQuery.error && items.length === 0 && (
            <EmptyState
              title={t("opportunities.closedWonEmptyTitle")}
              description={t("opportunities.closedWonEmptyDescription")}
            />
          )}
          {!opportunitiesQuery.isLoading && !opportunitiesQuery.error && items.length > 0 && (
            <div className="space-y-5">
              <section
                aria-label={t("opportunities.closedWonTitle")}
                className="grid grid-cols-1 gap-4 lg:grid-cols-2"
              >
                {items.map((item, index) => {
                  const need = normalizeLeadNeedType(item.needDescription);
                  const needLabel = need
                    ? t(`enums.leadNeed.${need}`)
                    : item.needDescriptionLabel || null;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!canReadDetail}
                      onClick={() =>
                        router.push(
                          canManage
                            ? PATHS.OPPORTUNITIES.DETAIL(item.id)
                            : PATHS.CRM.CLOSED_WON_DETAIL(item.id),
                        )
                      }
                      style={getCardRevealStyle(index)}
                      className="ds-reveal-card border-border bg-card hover:border-primary/40 hover:bg-muted/30 focus-visible:ring-ring border-t-brand/50 @container flex w-full cursor-pointer flex-col gap-3.5 rounded-2xl border border-t-2 p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2 disabled:cursor-default"
                    >
                      <div className="flex w-full flex-col gap-2 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between @min-[28rem]:gap-3">
                        <CrmCardHeading
                          need={need}
                          name={item.name}
                          company={item.partnerName || item.leadCompanyName}
                        />
                        <CrmCardValue
                          label={t("opportunities.fields.finalValue")}
                          value={item.expectedValue}
                          tone="success"
                        />
                      </div>
                      <CrmCardFooter owner={item}>
                        <div className="text-muted-foreground flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
                          {item.closedAt && (
                            <span className="text-foreground inline-flex items-center gap-1.5 font-medium whitespace-nowrap tabular-nums">
                              <CalendarCheck2
                                className="text-muted-foreground size-3.5 shrink-0"
                                aria-hidden
                              />
                              {t("opportunities.closedOn", { date: formatCrmDate(item.closedAt) })}
                            </span>
                          )}
                          <span className="text-muted-foreground inline-flex min-w-0 items-center gap-1.5">
                            {needLabel && (
                              <>
                                <StatusBadge
                                  tone={need ? CRM_NEED_TYPE_TONE[need] : "neutral"}
                                  className="max-w-full min-w-0"
                                >
                                  <span className="sr-only">
                                    {t("leads.fields.needDescription")}:
                                  </span>
                                  <TruncatedText text={needLabel} lines={1} />
                                </StatusBadge>
                                <span aria-hidden>·</span>
                              </>
                            )}
                            <span className="whitespace-nowrap">
                              {t(`enums.opportunityType.${item.opportunityType}`)}
                            </span>
                          </span>
                        </div>
                      </CrmCardFooter>
                    </button>
                  );
                })}
              </section>
              <DataPagination
                page={params.page}
                pageSize={params.pageSize}
                total={total}
                onPageChange={(page) => void setParams({ page })}
                onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
              />
            </div>
          )}
        </div>
      </ListPage>
      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title={t("opportunities.filterTitle")}
        hasActiveDraft={Boolean(
          draft.opportunityType || draft.needDescription || draft.ownerUserId,
        )}
        onApply={applyFilter}
        onClear={resetFilter}
      >
        <div className="space-y-5">
          <FilterSelect
            label={t("opportunities.fields.type")}
            value={draft.opportunityType}
            onChange={(val) =>
              setDraft((prev) => ({ ...prev, opportunityType: val as typeof prev.opportunityType }))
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
              setDraft((prev) => ({ ...prev, needDescription: val as typeof prev.needDescription }))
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
    </>
  );
};
