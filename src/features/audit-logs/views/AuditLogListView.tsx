"use client";

import { useTranslations } from "next-intl";
import {
  DataListView,
  DataPagination,
  FilterDrawer,
  FilterToolbar,
  SettingsSectionPage,
} from "@/shared/components";
import { AuditLogCardList } from "../components/AuditLogCardList";
import { AuditLogDetailDrawer } from "../components/AuditLogDetailDrawer";
import { AuditLogFilterFields } from "../components/AuditLogFilterFields";
import { AuditLogListSkeleton } from "../components/skeletons/AuditLogListSkeleton";
import { useAuditLogListController } from "../hooks/useAuditLogListController";

export const AuditLogListView = () => {
  const t = useTranslations("audits");
  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    rowActions,
    filtersQuery,
    filterValues,
    draft,
    setDraft,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    selectedChangeSetId,
    selectedFocus,
    closeDetail,
    actionLabel,
    entityLabel,
  } = useAuditLogListController();

  const actionOptions = filtersQuery.data?.actions ?? [];
  const entityTableOptions = filtersQuery.data?.entityTables ?? [];

  return (
    <SettingsSectionPage subtitle={t("subtitle")}>
      <div className="space-y-4">
        <DataListView
          loading={query.isLoading}
          error={query.error}
          isEmpty={items.length === 0}
          onRetry={() => void query.refetch()}
          loadingFallback={<AuditLogListSkeleton />}
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              searchPlaceholder={t("searchPlaceholder")}
              onSearchChange={(q) => void setParams({ q, page: 1 })}
              inlineFilters={
                <AuditLogFilterFields
                  layout="inline"
                  values={filterValues}
                  actionOptions={actionOptions}
                  entityTableOptions={entityTableOptions}
                  onChange={(next) =>
                    void setParams({
                      category:
                        next.category === "auth" || next.category === "data"
                          ? next.category
                          : "all",
                      page: 1,
                    })
                  }
                  actionLabel={actionLabel}
                  entityLabel={entityLabel}
                />
              }
              activeFilterCount={activeFilterCount}
              onOpenFilter={openFilterDrawer}
            />
          }
          pagination={
            <DataPagination
              page={params.page}
              pageSize={params.pageSize}
              total={query.data?.total ?? 0}
              onPageChange={(page) => void setParams({ page })}
              onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
            />
          }
        >
          <AuditLogCardList
            items={items}
            actionLabel={actionLabel}
            entityLabel={entityLabel}
            maskedLabel={t("maskedActor")}
            rowActions={rowActions}
          />
        </DataListView>
      </div>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={Boolean(
          (draft.category && draft.category !== "all") ||
          draft.actions ||
          draft.entityTables ||
          draft.entityId ||
          draft.fieldName ||
          draft.ipAddress ||
          draft.from ||
          draft.to ||
          draft.sortDir !== "desc",
        )}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <AuditLogFilterFields
          layout="stacked"
          values={draft}
          actionOptions={actionOptions}
          entityTableOptions={entityTableOptions}
          onChange={setDraft}
          actionLabel={actionLabel}
          entityLabel={entityLabel}
        />
      </FilterDrawer>

      <AuditLogDetailDrawer
        open={Boolean(selectedChangeSetId)}
        onOpenChange={closeDetail}
        changeSetId={selectedChangeSetId}
        focus={selectedFocus}
        actionLabel={actionLabel}
        entityLabel={entityLabel}
        maskedLabel={t("maskedValue")}
      />
    </SettingsSectionPage>
  );
};
