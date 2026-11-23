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
import { UserCardList } from "../components/UserCardList";
import { UserFilterFields } from "../components/UserFilterFields";
import { useUserListController } from "../hooks/useUserListController";

export const UserListView = () => {
  const t = useTranslations("users");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    columns,
    rowActions,
    statusLabel,
    roleOptions,
    canReadRoles,
    openCreate,
    openDetail,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draftStatus,
    setDraftStatus,
    draftRoleId,
    setDraftRoleId,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
  } = useUserListController();

  const createButton = (
    <Can policy="User.Create">
      <AppButton leftIcon={<Plus className="size-4" />} onClick={openCreate}>
        {t("createButton")}
      </AppButton>
    </Can>
  );

  const filterFields = (layout: "inline" | "stacked") => (
    <UserFilterFields
      layout={layout}
      status={layout === "inline" ? params.status : draftStatus}
      roleId={layout === "inline" ? params.roleId : draftRoleId}
      roleOptions={roleOptions}
      showRoleFilter={canReadRoles}
      onStatusChange={
        layout === "inline" ? (status) => void setParams({ status, page: 1 }) : setDraftStatus
      }
      onRoleChange={
        layout === "inline" ? (roleId) => void setParams({ roleId, page: 1 }) : setDraftRoleId
      }
    />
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
              inlineFilters={filterFields("inline")}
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
          <UserCardList items={items} statusLabel={statusLabel} rowActions={rowActions} />
        </DataListView>
      </div>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={Boolean(draftStatus || draftRoleId)}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <div className="space-y-4">{filterFields("stacked")}</div>
      </FilterDrawer>
    </Page>
  );
};
