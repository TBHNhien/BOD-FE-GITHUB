"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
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
  RecordPreviewSheet,
  StatusBadge,
  TableSkeleton,
} from "@/shared/components";
import { PartnerSectionTabs } from "@/features/crm-demo";
import { PATHS } from "@/shared/config/paths";
import { PartnerCardList } from "../components/PartnerCardList";
import { PartnerFilterFields } from "../components/PartnerFilterFields";
import {
  resolvePartnerStatusLabel,
  resolvePartnerStatusTone,
  resolvePartnerTypeLabel,
} from "../configs/partner.columns";
import { PARTNER_SORT_PRESETS, usePartnerListController } from "../hooks/usePartnerListController";
import type { PartnerListItem } from "../types/partner.type";

export const PartnerListView = () => {
  const router = useRouter();
  const tPartners = useTranslations("partners");
  const tCrm = useTranslations("crmDemo");
  const tFields = useTranslations("partners.fields");
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");
  const tHints = useTranslations("partners.hints");
  const tUsage = useTranslations("partners.usage");
  const tSort = useTranslations("partners.sort");
  const tCommon = useTranslations("common");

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

  const [previewRecord, setPreviewRecord] = useState<PartnerListItem | null>(null);

  const openDetail = (partner: PartnerListItem) => router.push(PATHS.PARTNERS.DETAIL(partner.id));

  const createButton = (
    <Can policy="Partner.Create">
      <AppButton
        leftIcon={<Plus className="size-4" />}
        onClick={() => router.push(PATHS.PARTNERS.CREATE)}
      >
        {tPartners("createButton")}
      </AppButton>
    </Can>
  );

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

  return (
    <Page
      title={tPartners("title")}
      subtitle={tPartners("subtitle")}
      breadcrumb={[
        { label: tCrm("breadcrumbRoot"), href: PATHS.CRM.ROOT },
        { label: tCrm("subNav.partners") },
      ]}
      actions={createButton}
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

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
            canUpdate={canUpdate}
            canDelete={canDelete}
            onPreview={setPreviewRecord}
            onOpenDetail={openDetail}
            onDelete={handleRequestDelete}
          />
        </DataListView>
      </div>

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

      <RecordPreviewSheet
        record={previewRecord}
        onClose={() => setPreviewRecord(null)}
        getView={(partner) => ({
          title: partner.name,
          badge: (
            <StatusBadge tone={resolvePartnerStatusTone(partner.status)}>
              {resolvePartnerStatusLabel(partner.status, tStatus)}
            </StatusBadge>
          ),
          fields: [
            {
              label: tFields("partnerType"),
              value: resolvePartnerTypeLabel(partner.partnerType, tTypes),
            },
            { label: tFields("contactName"), value: partner.contactName ?? tHints("noContact") },
            { label: tFields("email"), value: partner.email || "—" },
            { label: tFields("phone"), value: partner.phone || "—" },
            { label: tFields("address"), value: partner.address || "—" },
            {
              label: tUsage("productsTitle"),
              value:
                partner.productCount > 0
                  ? tUsage("products", { count: partner.productCount })
                  : tUsage("none"),
            },
            {
              label: tUsage("projectsTitle"),
              value:
                partner.projectCount > 0
                  ? tUsage("projects", { count: partner.projectCount })
                  : tUsage("none"),
            },
          ],
        })}
        footer={(partner) => (
          <AppButton type="button" size="lg" onClick={() => openDetail(partner)}>
            {canUpdate ? tCommon("edit") : tCommon("view")}
          </AppButton>
        )}
      />
    </Page>
  );
};
