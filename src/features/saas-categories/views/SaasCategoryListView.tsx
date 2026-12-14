"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataListView,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  SettingsSectionPage,
} from "@/shared/components";
import { SaasCategoryCardList } from "../components/SaasCategoryCardList";
import { SaasCategoryFormDrawer } from "../components/SaasCategoryFormDrawer";
import { SaasCategoryListSkeleton } from "../components/skeletons/SaasCategoryListSkeleton";
import { useSaasCategoryListController } from "../hooks/useSaasCategoryListController";

const STATUS_VALUES = ["active", "inactive"] as const;

export const SaasCategoryListView = () => {
  const t = useTranslations("saasCategories");
  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    rowActions,
    statusLabel,
    sortLabel,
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
  } = useSaasCategoryListController();

  const statusOptions = STATUS_VALUES.map((value) => ({
    value,
    label: t(`statusFilter.${value}`),
  }));

  const createButton = (
    <Can policy="SaasCategory.Create">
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
          loadingFallback={<SaasCategoryListSkeleton />}
          emptyAction={createButton}
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              searchPlaceholder={t("searchPlaceholder")}
              onSearchChange={(q) => void setParams({ q })}
              inlineFilters={
                <FilterSelect
                  value={params.status}
                  onChange={(status) => void setParams({ status })}
                  options={statusOptions}
                  placeholder={t("filters.status")}
                  allLabel={t("filters.allStatuses")}
                  className="w-48"
                />
              }
              activeFilterCount={activeFilterCount}
              onOpenFilter={openFilterDrawer}
            />
          }
        >
          <SaasCategoryCardList
            items={items}
            statusLabel={statusLabel}
            sortLabel={sortLabel}
            billingCycleLabel={(cycle) => t(`billingCycle.${cycle}`)}
            freeLabel={t("freePlanLabel")}
            rowActions={rowActions}
            onOpenDetail={openEdit}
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
        <FilterSelect
          label={t("filters.status")}
          value={draftStatus}
          onChange={setDraftStatus}
          options={statusOptions}
          placeholder={t("filters.status")}
          allLabel={t("filters.allStatuses")}
        />
      </FilterDrawer>

      <SaasCategoryFormDrawer
        open={drawer.open}
        onOpenChange={setDrawerOpen}
        record={drawer.record}
      />
    </SettingsSectionPage>
  );
};
