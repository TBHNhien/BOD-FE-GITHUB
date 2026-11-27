"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm } from "@/shared/components";
import type { PartnerSortBy, SortDirection } from "../constants/partner.constants";
import { partnerKeys, partnerQueries } from "../queries/partner.queries";
import { deletePartner } from "../services/partner.service";
import { usePartnerUiStore } from "../stores/usePartnerUiStore";
import type { PartnerFilterDraft, PartnerListItem } from "../types/partner.type";
import { usePartnerSearchParams } from "./usePartnerSearchParams";

const EMPTY_DRAFT: PartnerFilterDraft = {
  partnerType: "",
  status: "",
  productId: "",
  projectId: "",
};

const positiveId = (raw: string): number | undefined => {
  const value = Number(raw);
  return Number.isInteger(value) && value > 0 ? value : undefined;
};

export const PARTNER_SORT_PRESETS = [
  { id: "updatedDesc", sortBy: "updatedAt", sortDir: "desc" },
  { id: "updatedAsc", sortBy: "updatedAt", sortDir: "asc" },
  { id: "nameAsc", sortBy: "name", sortDir: "asc" },
  { id: "nameDesc", sortBy: "name", sortDir: "desc" },
] as const satisfies readonly {
  id: string;
  sortBy: PartnerSortBy;
  sortDir: SortDirection;
}[];

export const usePartnerListController = () => {
  const queryClient = useQueryClient();
  const tPartners = useTranslations("partners");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const { params, setParams, activeFilterCount } = usePartnerSearchParams();
  const isFilterDrawerOpen = usePartnerUiStore((s) => s.isFilterDrawerOpen);
  const setFilterDrawerOpen = usePartnerUiStore((s) => s.setFilterDrawerOpen);
  const [draft, setDraft] = useState<PartnerFilterDraft>(EMPTY_DRAFT);

  const queryParams = useMemo(
    () => ({
      q: params.q || undefined,
      partnerType: params.partnerType || undefined,
      status: params.status || undefined,
      productId: positiveId(params.productId),
      projectId: positiveId(params.projectId),
      page: params.page,
      pageSize: params.pageSize,
      sortBy: params.sortBy,
      sortDir: params.sortDir,
    }),
    [
      params.page,
      params.pageSize,
      params.partnerType,
      params.productId,
      params.projectId,
      params.q,
      params.sortBy,
      params.sortDir,
      params.status,
    ],
  );

  const query = useQuery(partnerQueries.list(queryParams));

  const openFilterDrawer = useCallback(() => {
    setDraft({
      partnerType: params.partnerType,
      status: params.status,
      productId: params.productId,
      projectId: params.projectId,
    });
    setFilterDrawerOpen(true);
  }, [params.partnerType, params.productId, params.projectId, params.status, setFilterDrawerOpen]);

  const applyFilterDraft = useCallback(() => {
    void setParams({ ...draft, page: 1 });
  }, [draft, setParams]);

  const clearFilterDraft = useCallback(() => {
    setDraft(EMPTY_DRAFT);
    void setParams({ ...EMPTY_DRAFT, page: 1 });
  }, [setParams]);

  const activeSortId =
    PARTNER_SORT_PRESETS.find(
      (preset) => preset.sortBy === params.sortBy && preset.sortDir === params.sortDir,
    )?.id ?? "";

  const handleSortChange = useCallback(
    (id: string) => {
      const preset = PARTNER_SORT_PRESETS.find((item) => item.id === id);
      if (!preset) return;
      void setParams({ sortBy: preset.sortBy, sortDir: preset.sortDir, page: 1 });
    },
    [setParams],
  );

  const handleRequestDelete = useCallback(
    (record: PartnerListItem) => {
      confirmDestructive({
        onConfirm: async () => {
          const res = await deletePartner(record.id);
          if (handleApiResponse(res, { successMessage: tPartners("deletedSuccess") })) {
            await queryClient.invalidateQueries({ queryKey: partnerKeys.all });
          }
        },
      });
    },
    [confirmDestructive, queryClient, tPartners],
  );

  const canUpdate = can("Partner.Update");
  const canDelete = can("Partner.Delete");

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data?.items ?? [],
    activeSortId,
    handleSortChange,
    canUpdate,
    canDelete,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft: Boolean(
      draft.partnerType || draft.status || draft.productId || draft.projectId,
    ),
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    handleRequestDelete,
  };
};
