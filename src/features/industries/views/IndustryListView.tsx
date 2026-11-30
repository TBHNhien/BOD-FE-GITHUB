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
import { IndustryCardList } from "../components/IndustryCardList";
import { IndustryFilterFields } from "../components/IndustryFilterFields";
import { IndustryFormDrawer } from "../components/IndustryFormDrawer";
import { useIndustryListController } from "../hooks/useIndustryListController";

/** Danh mục lĩnh vực dùng chung cho Dự án và Sản phẩm — đặt trong Phân hệ Cấu hình hệ thống (6.3). */
export const IndustryListView = () => {
  const t = useTranslations("industries");
  const tCommon = useTranslations("common");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    rowActions,
    statusLabel,
    previewRecord,
    openPreview,
    closePreview,
    drawer,
    openCreate,
    setDrawerOpen,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draftStatus,
    setDraftStatus,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
  } = useIndustryListController();

  const createButton = (
    <Can policy="Industry.Create">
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
                <IndustryFilterFields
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
          <IndustryCardList
            items={items}
            statusLabel={statusLabel}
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
        <IndustryFilterFields layout="stacked" status={draftStatus} onChange={setDraftStatus} />
      </FilterDrawer>

      <RecordPreviewSheet
        record={previewRecord}
        onClose={closePreview}
        getView={(industry) => ({
          title: industry.name,
          badge: (
            <StatusBadge tone={industry.isActive ? "success" : "neutral"}>
              {statusLabel(industry.isActive)}
            </StatusBadge>
          ),
          fields: [
            { label: t("fields.name"), value: industry.name },
            { label: t("fields.description"), value: industry.description || "—" },
          ],
        })}
        footer={(industry) => {
          const actions = rowActions(industry);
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

      <IndustryFormDrawer open={drawer.open} onOpenChange={setDrawerOpen} record={drawer.record} />
    </SettingsSectionPage>
  );
};
