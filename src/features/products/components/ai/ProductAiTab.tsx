"use client";

import { useCallback, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { ErrorState, useConfirm } from "@/shared/components";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useProductAiSearchParams } from "../../hooks/useProductAiSearchParams";
import { invalidateProductAiData, productAiQueries } from "../../queries/product-ai.queries";
import { deleteProductAiModel, deleteProductAiUsage } from "../../services/product-ai.service";
import type { ProductAiAnalyticsFilterParams } from "../../types/product-ai-analytics.type";
import type { ProductAiModel, ProductAiUsage } from "../../types/product-ai.type";
import { ProductAiAnalyticsSection } from "./analytics/ProductAiAnalyticsSection";
import { ProductAiKpiCards } from "./ProductAiKpiCards";
import { ProductAiModelDrawer } from "./ProductAiModelDrawer";
import { ProductAiModelSection } from "./ProductAiModelSection";
import { ProductAiUsageDrawer } from "./ProductAiUsageDrawer";
import { ProductAiUsageSection } from "./ProductAiUsageSection";

const EMPTY_MODELS: ProductAiModel[] = [];

interface ProductAiTabProps {
  productId: string;
  canUpdate: boolean;
}

export const ProductAiTab = ({ productId, canUpdate }: ProductAiTabProps) => {
  const tModels = useTranslations("products.ai.models");
  const tUsage = useTranslations("products.ai.usage");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const { params, setParams, setFilters, urlPeriod, aiModelId, search, page, pageSize } =
    useProductAiSearchParams();

  const analyticsParams: ProductAiAnalyticsFilterParams = {
    fromDate: urlPeriod?.fromDate,
    toDate: urlPeriod?.toDate,
    aiModelId,
  };
  const analyticsQuery = useQuery(productAiQueries.analytics(productId, analyticsParams));

  // Kỳ mặc định (khi URL trống) lấy từ periodInfo của BE để KPI, biểu đồ, model và nhật ký cùng một kỳ.
  const period =
    urlPeriod ??
    (analyticsQuery.data
      ? {
          fromDate: analyticsQuery.data.periodInfo.fromDate,
          toDate: analyticsQuery.data.periodInfo.toDate,
        }
      : null);

  const modelsQuery = useQuery({
    ...productAiQueries.models(productId, {
      fromDate: period?.fromDate,
      toDate: period?.toDate,
    }),
    enabled: urlPeriod !== null || !analyticsQuery.isPending,
  });
  const usagesQuery = useQuery({
    ...productAiQueries.usages(productId, {
      aiModelId,
      search,
      fromDate: period?.fromDate,
      toDate: period?.toDate,
      page,
      pageSize,
    }),
    enabled: urlPeriod !== null || !analyticsQuery.isPending,
  });

  const models = modelsQuery.data ?? EMPTY_MODELS;

  const [isModelDrawerOpen, setModelDrawerOpen] = useState(false);
  const [editingModel, setEditingModel] = useState<ProductAiModel | null>(null);
  const [isUsageDrawerOpen, setUsageDrawerOpen] = useState(false);
  const [editingUsage, setEditingUsage] = useState<ProductAiUsage | null>(null);

  const invalidateAi = useCallback(
    () => invalidateProductAiData(queryClient, productId),
    [productId, queryClient],
  );

  const openCreateModel = () => {
    setEditingModel(null);
    setModelDrawerOpen(true);
  };

  const openEditModel = (model: ProductAiModel) => {
    setEditingModel(model);
    setModelDrawerOpen(true);
  };

  const openCreateUsage = () => {
    setEditingUsage(null);
    setUsageDrawerOpen(true);
  };

  const openEditUsage = useCallback((usage: ProductAiUsage) => {
    setEditingUsage(usage);
    setUsageDrawerOpen(true);
  }, []);

  const handleDeleteModel = (model: ProductAiModel) => {
    confirmDestructive({
      onConfirm: async () => {
        const res = await deleteProductAiModel(productId, model.id);
        if (handleApiResponse(res, { successMessage: tModels("deletedSuccess") })) {
          await invalidateAi();
        }
      },
    });
  };

  const handleDeleteUsage = useCallback(
    (usage: ProductAiUsage) => {
      confirmDestructive({
        onConfirm: async () => {
          const res = await deleteProductAiUsage(productId, usage.id);
          if (handleApiResponse(res, { successMessage: tUsage("deletedSuccess") })) {
            await invalidateAi();
          }
        },
      });
    },
    [confirmDestructive, invalidateAi, productId, tUsage],
  );

  if (analyticsQuery.error) {
    return (
      <ErrorState error={analyticsQuery.error} onRetry={() => void analyticsQuery.refetch()} />
    );
  }

  if (modelsQuery.error) {
    return <ErrorState error={modelsQuery.error} onRetry={() => void modelsQuery.refetch()} />;
  }

  return (
    <div className="space-y-6">
      <ProductAiKpiCards kpis={analyticsQuery.data?.kpis} isLoading={analyticsQuery.isLoading} />

      <ProductAiAnalyticsSection
        analytics={analyticsQuery.data}
        isLoading={analyticsQuery.isLoading}
      />

      <ProductAiModelSection
        models={models}
        canUpdate={canUpdate}
        onAdd={openCreateModel}
        onEdit={openEditModel}
        onDelete={handleDeleteModel}
      />

      <ProductAiUsageSection
        models={models}
        filters={params}
        onApplyFilters={setFilters}
        searchValue={params.q ?? ""}
        onSearchChange={(q) => setFilters({ q: q.trim() || null })}
        usages={usagesQuery.data}
        isLoading={usagesQuery.isLoading}
        error={usagesQuery.error}
        onRetry={() => void usagesQuery.refetch()}
        page={page}
        pageSize={pageSize}
        onPageChange={(nextPage) => void setParams({ page: nextPage })}
        onPageSizeChange={(nextPageSize) => void setParams({ pageSize: nextPageSize, page: 1 })}
        canUpdate={canUpdate}
        onAdd={openCreateUsage}
        onEdit={openEditUsage}
        onDelete={handleDeleteUsage}
      />

      <ProductAiModelDrawer
        productId={productId}
        open={isModelDrawerOpen}
        onOpenChange={setModelDrawerOpen}
        record={editingModel}
        canEdit={canUpdate}
      />

      <ProductAiUsageDrawer
        productId={productId}
        models={models}
        open={isUsageDrawerOpen}
        onOpenChange={setUsageDrawerOpen}
        record={editingUsage}
        canEdit={canUpdate}
      />
    </div>
  );
};
