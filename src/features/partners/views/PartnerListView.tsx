"use client";

import { useRouter } from "next/navigation";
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
import { PATHS } from "@/shared/config/paths";
import { PartnerCardList } from "../components/PartnerCardList";
import { PartnerFilterFields } from "../components/PartnerFilterFields";
import { usePartnerListController } from "../hooks/usePartnerListController";

export const PartnerListView = () => {
  const router = useRouter();
  const tPartners = useTranslations("partners");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    columns,
    canDelete,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft,
    applyInlineFilter,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    handleRequestDelete,
  } = usePartnerListController();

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

  return (
    <Page title={tPartners("title")} subtitle={tPartners("subtitle")} actions={createButton}>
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
            onSearchChange={(q) => void setParams({ q, page: 1 })}
            inlineFilters={
              <PartnerFilterFields
                layout="inline"
                values={{ partnerType: params.partnerType, status: params.status }}
                onChange={applyInlineFilter}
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
            onRowClick={(row) => router.push(PATHS.PARTNERS.DETAIL(row.id))}
          />
        </div>

        <PartnerCardList
          items={items}
          canDelete={canDelete}
          onOpenDetail={(partner) => router.push(PATHS.PARTNERS.DETAIL(partner.id))}
          onDelete={handleRequestDelete}
        />
      </DataListView>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={hasActiveDraft}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <PartnerFilterFields
          layout="stacked"
          values={draft}
          onChange={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
        />
      </FilterDrawer>
    </Page>
  );
};
