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
import { ProductCardGrid } from "../components/ProductCardGrid";
import { ProductFilterFields } from "../components/ProductFilterFields";
import { useProductListController } from "../hooks/useProductListController";

export const ProductListView = () => {
  const router = useRouter();
  const tProducts = useTranslations("products");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    ownersData,
    industryOptions,
    canFilterIndustry,
    ownersMap,
    canUpdate,
    canDelete,
    items,
    columns,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    handleRequestDelete,
  } = useProductListController();

  return (
    <Page
      title={tProducts("title")}
      subtitle={tProducts("subtitle")}
      actions={
        <Can policy="Product.Create">
          <AppButton
            leftIcon={<Plus className="size-4" />}
            onClick={() => router.push(PATHS.PRODUCTS.CREATE)}
          >
            {tProducts("createButton")}
          </AppButton>
        </Can>
      }
    >
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={items.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={<TableSkeleton rows={6} />}
        emptyAction={
          <Can policy="Product.Create">
            <AppButton
              leftIcon={<Plus className="size-4" />}
              onClick={() => router.push(PATHS.PRODUCTS.CREATE)}
            >
              {tProducts("createButton")}
            </AppButton>
          </Can>
        }
        toolbar={
          <FilterToolbar
            searchValue={params.search}
            onSearchChange={(search) => void setParams({ search, page: 1 })}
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
            onRowClick={(row) => router.push(PATHS.PRODUCTS.DETAIL(row.id))}
          />
        </div>

        <ProductCardGrid
          items={items}
          ownersMap={ownersMap}
          canUpdate={canUpdate}
          canDelete={canDelete}
          onOpenDetail={(prd) => router.push(PATHS.PRODUCTS.DETAIL(prd.id))}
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
        <ProductFilterFields
          values={draft}
          ownersData={ownersData}
          industryOptions={industryOptions}
          canFilterIndustry={canFilterIndustry}
          onChange={setDraft}
        />
      </FilterDrawer>
    </Page>
  );
};
