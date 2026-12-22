"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { buildProductColumns } from "../configs/product.columns";
import { productKeys, productQueries } from "../queries/product.queries";
import { deleteProduct } from "../services/product.service";
import { useProductUiStore } from "../stores/useProductUiStore";
import type { ProductFilterDraft, ProductOwnerOption } from "../types/product.type";
import { useProductSearchParams } from "./useProductSearchParams";

const EMPTY_DRAFT: ProductFilterDraft = {
  status: "",
  pricingModel: "",
  ownerUserId: "",
  industryId: "",
};

/** URL có thể bị sửa tay: chỉ nhận ID nguyên dương, còn lại coi như không lọc. */
const parsePositiveId = (raw: string): number | undefined => {
  const trimmed = raw.trim();
  return /^[1-9]\d*$/.test(trimmed) ? Number(trimmed) : undefined;
};

export const useProductListController = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const tProducts = useTranslations("products");
  const tFields = useTranslations("products.fields");
  const tStatus = useTranslations("products.status");
  const tPricing = useTranslations("products.pricing");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const { params, setParams, activeFilterCount } = useProductSearchParams();
  const isFilterDrawerOpen = useProductUiStore((s) => s.isFilterDrawerOpen);
  const setFilterDrawerOpen = useProductUiStore((s) => s.setFilterDrawerOpen);

  const [draft, setDraft] = useState<ProductFilterDraft>(EMPTY_DRAFT);

  const parsedOwnerId = useMemo(() => parsePositiveId(params.ownerUserId), [params.ownerUserId]);
  const parsedIndustryId = useMemo(() => parsePositiveId(params.industryId), [params.industryId]);

  const queryParams = useMemo(
    () => ({
      page: params.page,
      pageSize: params.pageSize,
      search: params.search || undefined,
      status: params.status || undefined,
      pricingModel: params.pricingModel || undefined,
      ownerUserId: parsedOwnerId,
      industryId: parsedIndustryId,
    }),
    [
      params.page,
      params.pageSize,
      params.pricingModel,
      params.search,
      params.status,
      parsedOwnerId,
      parsedIndustryId,
    ],
  );

  const query = useQuery(productQueries.list(queryParams));
  // Danh mục của module khác có quyền riêng — không gọi khi thiếu quyền để khỏi nhận 403.
  const canReadIndustries = can("Industry.ReadAll");
  const ownersQuery = useQuery({ ...productQueries.owners(), enabled: can("User.ReadAll") });
  const industriesQuery = useQuery({ ...productQueries.industries(), enabled: canReadIndustries });

  const ownersMap = useMemo(() => {
    const map = new Map<number, ProductOwnerOption>();
    for (const owner of ownersQuery.data?.items ?? []) {
      map.set(owner.id, owner);
    }
    return map;
  }, [ownersQuery.data?.items]);

  const openFilterDrawer = useCallback(() => {
    setDraft({
      status: params.status,
      pricingModel: params.pricingModel,
      ownerUserId: params.ownerUserId,
      industryId: params.industryId,
    });
    setFilterDrawerOpen(true);
  }, [
    params.industryId,
    params.ownerUserId,
    params.pricingModel,
    params.status,
    setFilterDrawerOpen,
  ]);

  const applyFilterDraft = useCallback(() => {
    void setParams({
      status: draft.status,
      pricingModel: draft.pricingModel,
      ownerUserId: draft.ownerUserId.trim(),
      industryId: draft.industryId,
      page: 1,
    });
  }, [draft, setParams]);

  const clearFilterDraft = useCallback(() => {
    setDraft(EMPTY_DRAFT);
    void setParams({
      status: "",
      pricingModel: "",
      ownerUserId: "",
      industryId: "",
      page: 1,
    });
  }, [setParams]);

  const hasActiveDraft = Boolean(
    draft.status || draft.pricingModel || draft.ownerUserId.trim() || draft.industryId,
  );

  const handleRequestDelete = useCallback(
    (record: { id: number }) => {
      confirmDestructive({
        onConfirm: async () => {
          const res = await deleteProduct(record.id);
          if (handleApiResponse(res, { successMessage: tProducts("deletedSuccess") })) {
            await queryClient.invalidateQueries({ queryKey: productKeys.all });
          }
        },
      });
    },
    [confirmDestructive, queryClient, tProducts],
  );

  const canUpdate = can("Product.Update");
  const canDelete = can("Product.Delete");

  const columns = useMemo(
    () =>
      buildProductColumns({
        tFields: (k) => tFields(k as "name"),
        tStatus: (st) => tStatus(st),
        tPricing: (pm) => tPricing(pm),
        tActions: (act) => tProducts(act),
        ownersMap,
        canUpdate,
        canDelete,
        onEdit: (record) => router.push(PATHS.PRODUCTS.DETAIL(record.id)),
        onDelete: handleRequestDelete,
      }),
    [
      canDelete,
      canUpdate,
      handleRequestDelete,
      ownersMap,
      router,
      tFields,
      tPricing,
      tProducts,
      tStatus,
    ],
  );

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    ownersData: ownersQuery.data,
    industryOptions: industriesQuery.data ?? [],
    canFilterIndustry: canReadIndustries,
    ownersMap,
    canUpdate,
    canDelete,
    items: query.data?.items ?? [],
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
  };
};
