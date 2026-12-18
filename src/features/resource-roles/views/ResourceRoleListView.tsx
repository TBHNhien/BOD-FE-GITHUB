"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataListView,
  FilterDrawer,
  FilterToolbar,
  SettingsSectionPage,
} from "@/shared/components";
import { ResourceRoleCardList } from "../components/ResourceRoleCardList";
import { ResourceRoleFilterFields } from "../components/ResourceRoleFilterFields";
import { ResourceRoleFormDrawer } from "../components/ResourceRoleFormDrawer";
import { ResourceRoleListSkeleton } from "../components/skeletons/ResourceRoleListSkeleton";
import { useResourceRoleListController } from "../hooks/useResourceRoleListController";

/** Cấu hình chi phí theo vai trò nhân sự (DASHBO-186) — đơn giá mặc định dùng cho Cơ cấu nhân sự dự án. */
export const ResourceRoleListView = () => {
  const t = useTranslations("resourceRoles");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    rowActions,
    drawer,
    openCreate,
    openEdit,
    setDrawerOpen,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draftStatus,
    setDraftStatus,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
  } = useResourceRoleListController();

  const createButton = (
    <Can policy="ResourceRole.Create">
      <AppButton leftIcon={<Plus className="size-4" />} onClick={openCreate}>
        {t("createButton")}
      </AppButton>
    </Can>
  );

  return (
    <SettingsSectionPage actions={createButton}>
      <div className="space-y-4">
        <DataListView
          loading={query.isLoading}
          error={query.error}
          isEmpty={items.length === 0}
          onRetry={() => void query.refetch()}
          loadingFallback={<ResourceRoleListSkeleton />}
          emptyAction={createButton}
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              searchPlaceholder={t("searchPlaceholder")}
              onSearchChange={(q) => void setParams({ q })}
              inlineFilters={
                <ResourceRoleFilterFields
                  layout="inline"
                  status={params.status}
                  onChange={(status) => void setParams({ status })}
                />
              }
              activeFilterCount={activeFilterCount}
              onOpenFilter={openFilterDrawer}
            />
          }
        >
          <ResourceRoleCardList items={items} rowActions={rowActions} onOpenDetail={openEdit} />
        </DataListView>
      </div>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={Boolean(draftStatus)}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <ResourceRoleFilterFields layout="stacked" status={draftStatus} onChange={setDraftStatus} />
      </FilterDrawer>

      <ResourceRoleFormDrawer
        open={drawer.open}
        onOpenChange={setDrawerOpen}
        record={drawer.record}
      />
    </SettingsSectionPage>
  );
};
