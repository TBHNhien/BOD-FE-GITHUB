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
  SectionTabs,
  TableSkeleton,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { IndustryCardList } from "../components/IndustryCardList";
import { IndustryFilterFields } from "../components/IndustryFilterFields";
import { IndustryFormDrawer } from "../components/IndustryFormDrawer";
import { useIndustryListController } from "../hooks/useIndustryListController";

/** Danh mục lĩnh vực dùng chung cho Dự án và Sản phẩm — đặt trong mục Dự án. */
export const IndustryListView = () => {
  const t = useTranslations("industries");
  const tProjects = useTranslations("projects");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    columns,
    rowActions,
    statusLabel,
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
  } = useIndustryListController();

  const createButton = (
    <Can policy="Industry.Create">
      <AppButton leftIcon={<Plus className="size-4" />} onClick={openCreate}>
        {t("createButton")}
      </AppButton>
    </Can>
  );

  return (
    <Page
      title={t("title")}
      subtitle={t("subtitle")}
      breadcrumb={[{ label: tProjects("title"), href: PATHS.PROJECTS.ROOT }, { label: t("title") }]}
      actions={createButton}
    >
      <div className="space-y-4">
        <SectionTabs
          items={[
            { href: PATHS.PROJECTS.ROOT, label: t("tabs.projects") },
            { href: PATHS.PROJECTS.INDUSTRIES, label: t("tabs.industries") },
          ]}
        />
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
          <div className="hidden md:block">
            <DataTable
              data={items}
              columns={columns}
              getRowId={(row) => String(row.id)}
              onRowClick={openEdit}
            />
          </div>
          <IndustryCardList items={items} statusLabel={statusLabel} rowActions={rowActions} />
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

      <IndustryFormDrawer open={drawer.open} onOpenChange={setDrawerOpen} record={drawer.record} />
    </Page>
  );
};
