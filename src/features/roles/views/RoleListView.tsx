"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataListView,
  DataPagination,
  FilterDrawer,
  FilterToolbar,
  RecordPreviewSheet,
  SettingsSectionPage,
  StatusBadge,
  TableSkeleton,
} from "@/shared/components";
import { RoleCardList } from "../components/RoleCardList";
import { RoleFilterFields } from "../components/RoleFilterFields";
import { useRoleListController } from "../hooks/useRoleListController";

export const RoleListView = () => {
  const t = useTranslations("roles");
  const tCommon = useTranslations("common");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    rowActions,
    statusLabel,
    localeName,
    previewRecord,
    openPreview,
    closePreview,
    openCreate,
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
    <SettingsSectionPage subtitle={t("subtitle")} actions={createButton}>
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
          <RoleCardList
            items={items}
            statusLabel={statusLabel}
            localeName={localeName}
            rowActions={rowActions}
            onPreview={openPreview}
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

      <RecordPreviewSheet
        record={previewRecord}
        onClose={closePreview}
        getView={(role) => ({
          title: localeName(role),
          badge: (
            <StatusBadge tone={role.isActive ? "success" : "neutral"}>
              {statusLabel(role.isActive)}
            </StatusBadge>
          ),
          fields: [{ label: t("fields.nameEn"), value: role.nameEn }],
        })}
        footer={(role) => {
          const actions = rowActions(role);
          return (
            <AppButton
              type="button"
              size="lg"
              onClick={() => {
                closePreview();
                actions.onEdit();
              }}
            >
              {actions.readOnly ? tCommon("view") : tCommon("edit")}
            </AppButton>
          );
        }}
      />
    </SettingsSectionPage>
  );
};
