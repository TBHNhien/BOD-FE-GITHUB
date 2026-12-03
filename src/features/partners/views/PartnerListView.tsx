"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Handshake, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataListView,
  DataPagination,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  Page,
  SettingsSectionPage,
  TableSkeleton,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { PartnerCardList } from "../components/PartnerCardList";
import { PartnerFilterFields } from "../components/PartnerFilterFields";
import { PARTNER_SORT_PRESETS, usePartnerListController } from "../hooks/usePartnerListController";
import type { PartnerListItem } from "../types/partner.type";

export type PartnerListMode = "view" | "manage";

export const PartnerListView = ({
  mode = "view",
  topSlot,
}: {
  mode?: PartnerListMode;
  topSlot?: ReactNode;
}) => {
  const router = useRouter();
  const tPartners = useTranslations("partners");
  const tSort = useTranslations("partners.sort");

  const canManage = mode === "manage";

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    activeSortId,
    handleSortChange,
    canUpdate,
    canDelete,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    handleRequestDelete,
  } = usePartnerListController();

  const allowUpdate = canManage && canUpdate;
  const allowDelete = canManage && canDelete;

  const openDetail = (partner: PartnerListItem) =>
    router.push(
      canManage ? PATHS.PARTNERS.DETAIL(partner.id) : PATHS.CRM.PARTNER_DETAIL(partner.id),
    );

  const createButton = canManage ? (
    <Can policy="Partner.Create">
      <AppButton
        leftIcon={<Plus className="size-4" />}
        onClick={() => router.push(PATHS.PARTNERS.CREATE)}
      >
        {tPartners("createButton")}
      </AppButton>
    </Can>
  ) : undefined;

  const sortSelect = (
    <FilterSelect
      value={activeSortId}
      onChange={handleSortChange}
      showAllOption={false}
      placeholder={tSort("label")}
      options={PARTNER_SORT_PRESETS.map((preset) => ({
        value: preset.id,
        label: tSort(preset.id),
      }))}
    />
  );

  const content = (
    <div className="space-y-6">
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
            searchPlaceholder={tPartners("searchPlaceholder")}
            onSearchChange={(q) => void setParams({ q, page: 1 })}
            inlineFilters={sortSelect}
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
        <PartnerCardList
          items={items}
          canUpdate={allowUpdate}
          canDelete={allowDelete}
          onOpenDetail={openDetail}
          onDelete={handleRequestDelete}
        />
      </DataListView>
    </div>
  );

  if (canManage) {
    return (
      <>
        <SettingsSectionPage subtitle={tPartners("subtitle")} actions={createButton}>
          {content}
        </SettingsSectionPage>
        <FilterDrawer
          open={isFilterDrawerOpen}
          onOpenChange={setFilterDrawerOpen}
          hasActiveDraft={hasActiveDraft}
          onClear={clearFilterDraft}
          onApply={applyFilterDraft}
        >
          <PartnerFilterFields
            values={draft}
            onChange={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
          />
        </FilterDrawer>
      </>
    );
  }

  return (
    <>
      <Page title={tPartners("title")} subtitle={tPartners("subtitle")} titleIcon={Handshake}>
        {topSlot ? (
          <div className="space-y-5">
            {topSlot}
            {content}
          </div>
        ) : (
          content
        )}
      </Page>
      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={hasActiveDraft}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <PartnerFilterFields
          values={draft}
          onChange={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
        />
      </FilterDrawer>
    </>
  );
};
