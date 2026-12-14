"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Handshake } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DataListView,
  DataPagination,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  Page,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { PartnerCardList } from "../components/PartnerCardList";
import { PartnerFilterFields } from "../components/PartnerFilterFields";
import { PartnerCardsSkeleton } from "../components/skeletons/PartnerListSkeleton";
import { PARTNER_SORT_PRESETS, usePartnerListController } from "../hooks/usePartnerListController";
import type { PartnerListItem } from "../types/partner.type";

/** Danh sách đối tác chỉ để xem (Đối Tác & Khách Hàng → Đối tác); không còn màn thêm/sửa/xoá trong Cấu Hình Hệ Thống. */
export const PartnerListView = ({ topSlot }: { topSlot?: ReactNode }) => {
  const router = useRouter();
  const tPartners = useTranslations("partners");
  const tSort = useTranslations("partners.sort");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    activeSortId,
    handleSortChange,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
  } = usePartnerListController();

  const openDetail = (partner: PartnerListItem) =>
    router.push(PATHS.CRM.PARTNER_DETAIL(partner.id));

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
        loadingFallback={<PartnerCardsSkeleton />}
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
        <PartnerCardList items={items} onOpenDetail={openDetail} />
      </DataListView>
    </div>
  );

  return (
    <>
      <Page title={tPartners("title")} titleIcon={Handshake}>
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
