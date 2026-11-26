"use client";

import { useCallback, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { ErrorState, useConfirm } from "@/shared/components";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useProductAiSearchParams } from "../../hooks/useProductAiSearchParams";
import { productAiKeys, productAiQueries } from "../../queries/product-ai.queries";
import { deleteProductAiModel, deleteProductAiUsage } from "../../services/product-ai.service";
import type { ProductAiModel, ProductAiUsage } from "../../types/product-ai.type";
import { summarizeProductAi } from "../../utils/product-ai.format";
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

  const { params, setParams, setFilters, modelFilterParams, usageFilterParams } =
    useProductAiSearchParams();

  const modelsQuery = useQuery(productAiQueries.models(productId, modelFilterParams));
  const usagesQuery = useQuery(productAiQueries.usages(productId, usageFilterParams));

  const models = modelsQuery.data ?? EMPTY_MODELS;
  const kpi = summarizeProductAi(models);

  const [isModelDrawerOpen, setModelDrawerOpen] = useState(false);
  const [editingModel, setEditingModel] = useState<ProductAiModel | null>(null);
  const [isUsageDrawerOpen, setUsageDrawerOpen] = useState(false);
  const [editingUsage, setEditingUsage] = useState<ProductAiUsage | null>(null);

  const invalidateAi = useCallback(
    () => queryClient.invalidateQueries({ queryKey: productAiKeys.byProduct(productId) }),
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

  if (modelsQuery.error) {
    return <ErrorState error={modelsQuery.error} onRetry={() => void modelsQuery.refetch()} />;
  }

  return (
    <div className="space-y-6">
      <ProductAiKpiCards kpi={kpi} isLoading={modelsQuery.isLoading} />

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
        page={usageFilterParams.page ?? 1}
        pageSize={usageFilterParams.pageSize ?? 10}
        onPageChange={(page) => void setParams({ page })}
        onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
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
