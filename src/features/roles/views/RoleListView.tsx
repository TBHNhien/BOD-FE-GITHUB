"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataListView,
  DataPagination,
  DataTable,
  FilterDrawer,
  FilterToolbar,
  Page,
  TableSkeleton,
} from "@/shared/components";
import { RoleCardList } from "../components/RoleCardList";
import { RoleFilterFields } from "../components/RoleFilterFields";
import { useRoleListController } from "../hooks/useRoleListController";

export const RoleListView = () => {
  const t = useTranslations("roles");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    columns,
    rowActions,
    statusLabel,
    localeName,
    openCreate,
    openDetail,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draftStatus,
    setDraftStatus,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
  } = useRoleListController();

  const createButton = (
    <Can policy="Role.Create">
      <AppButton leftIcon={<Plus className="size-4" />} onClick={openCreate}>
        {t("createButton")}
      </AppButton>
    </Can>
  );

  return (
    <Page title={t("title")} subtitle={t("subtitle")} actions={createButton}>
      <div className="space-y-4">
        <DataListView
          loading={query.isLoading}
          error={query.error}
          isEmpty={items.length === 0}
          onRetry={() => void query.refetch()}
          loadingFallback={<TableSkeleton rows={6} />}
          emptyAction={createButton}
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              searchPlaceholder={t("searchPlaceholder")}
              onSearchChange={(q) => void setParams({ q, page: 1 })}
              inlineFilters={
                <RoleFilterFields
                  layout="inline"
                  status={params.status}
                  onChange={(status) => void setParams({ status, page: 1 })}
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
          <div className="hidden md:block">
            <DataTable
              data={items}
              columns={columns}
              getRowId={(row) => String(row.id)}
              onRowClick={openDetail}
            />
          </div>
          <RoleCardList
            items={items}
            statusLabel={statusLabel}
            localeName={localeName}
            rowActions={rowActions}
          />
        </DataListView>
      </div>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={Boolean(draftStatus)}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <RoleFilterFields layout="stacked" status={draftStatus} onChange={setDraftStatus} />
      </FilterDrawer>
    </Page>
  );
};
