"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  DataPagination,
  DataTable,
  DateInput,
  EmptyState,
  ErrorState,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  TableSkeleton,
} from "@/shared/components";
import type { PaginatedData } from "@/shared/types/api.type";
import { buildProductAiUsageColumns } from "../../configs/product-ai-usage.columns";
import type { ProductAiModel, ProductAiUsage } from "../../types/product-ai.type";
import type { ProductAiSearchParams } from "../../hooks/useProductAiSearchParams";
import { ProductAiUsageCards } from "./ProductAiUsageCards";

interface ProductAiUsageSectionProps {
  models: readonly ProductAiModel[];
  filters: ProductAiSearchParams;
  onApplyFilters: (next: Partial<ProductAiSearchParams>) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  usages: PaginatedData<ProductAiUsage> | undefined;
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  canUpdate: boolean;
  onAdd: () => void;
  onEdit: (usage: ProductAiUsage) => void;
  onDelete: (usage: ProductAiUsage) => void;
}

const EMPTY_DRAFT: ProductAiSearchParams = { from: null, to: null, aiModel: null, q: null };
const EMPTY_USAGES: ProductAiUsage[] = [];

export const ProductAiUsageSection = ({
  models,
  filters,
  onApplyFilters,
  searchValue,
  onSearchChange,
  usages,
  isLoading,
  error,
  onRetry,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  canUpdate,
  onAdd,
  onEdit,
  onDelete,
}: ProductAiUsageSectionProps) => {
  const t = useTranslations("products.ai.usage");
  const tFilters = useTranslations("products.ai.filters");
  const tColumns = useTranslations("products.ai.usage.columns");
  const tCommon = useTranslations("common");

  const [isFilterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState<ProductAiSearchParams>(EMPTY_DRAFT);

  const activeFilterCount = [filters.aiModel, filters.from, filters.to].filter(Boolean).length;
  const hasActiveDraft = Boolean(draft.aiModel || draft.from || draft.to);

  const openFilter = () => {
    setDraft({ from: filters.from, to: filters.to, aiModel: filters.aiModel, q: filters.q });
    setFilterOpen(true);
  };

  const columns = useMemo(
    () =>
      buildProductAiUsageColumns({
        tColumns: (key) => tColumns(key as "date"),
        canUpdate,
        onEdit,
        onDelete,
      }),
    [tColumns, canUpdate, onEdit, onDelete],
  );

  const modelOptions = models.map((model) => ({
    value: String(model.id),
    label: `${model.name} · ${model.modelName}`,
  }));

  const rows = usages?.items ?? EMPTY_USAGES;
  const total = usages?.total ?? 0;
  const hasFilter = activeFilterCount > 0 || Boolean(filters.q);

  const renderBody = () => {
    if (isLoading) return <TableSkeleton rows={4} />;
    if (error) return <ErrorState error={error} onRetry={onRetry} />;
    if (rows.length === 0) {
      return (
        <EmptyState
          title={hasFilter ? tCommon("emptyTitle") : t("empty")}
          description={hasFilter ? tCommon("emptyDescription") : undefined}
        />
      );
    }
    return (
      <>
        <div className="hidden md:block">
          <DataTable
            data={rows}
            columns={columns}
            getRowId={(row) => String(row.id)}
            minWidthClassName="min-w-[960px]"
          />
        </div>
        <ProductAiUsageCards
          usages={rows}
          canUpdate={canUpdate}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <h3 className="text-foreground text-base font-semibold">{t("title")}</h3>
          <p className="text-muted-foreground text-xs leading-relaxed">{t("description")}</p>
        </div>
        {canUpdate && (
          <AppButton
            type="button"
            leftIcon={<Plus className="size-4" />}
            disabled={models.length === 0}
            onClick={onAdd}
          >
            {t("add")}
          </AppButton>
        )}
      </div>

      <FilterToolbar
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        searchPlaceholder={tFilters("search")}
        activeFilterCount={activeFilterCount}
        onOpenFilter={openFilter}
      />

      {renderBody()}

      {!isLoading && !error && rows.length > 0 && (
        <DataPagination
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}

      <FilterDrawer
        open={isFilterOpen}
        onOpenChange={setFilterOpen}
        title={tFilters("title")}
        description={tFilters("description")}
        hasActiveDraft={hasActiveDraft}
        onClear={() => setDraft(EMPTY_DRAFT)}
        onApply={() => onApplyFilters(draft)}
      >
        <FilterSelect
          label={tFilters("model")}
          value={draft.aiModel ?? ""}
          onChange={(aiModel) => setDraft((prev) => ({ ...prev, aiModel: aiModel || null }))}
          options={modelOptions}
          placeholder={tFilters("model")}
          allLabel={tFilters("allModels")}
        />
        <div className="space-y-1.5">
          <p className="text-foreground text-sm font-medium">{tFilters("from")}</p>
          <DateInput
            value={draft.from ?? ""}
            maxDate={draft.to ?? undefined}
            onChange={(from) => setDraft((prev) => ({ ...prev, from: from || null }))}
          />
        </div>
        <div className="space-y-1.5">
          <p className="text-foreground text-sm font-medium">{tFilters("to")}</p>
          <DateInput
            value={draft.to ?? ""}
            minDate={draft.from ?? undefined}
            onChange={(to) => setDraft((prev) => ({ ...prev, to: to || null }))}
          />
        </div>
      </FilterDrawer>
    </div>
  );
};
