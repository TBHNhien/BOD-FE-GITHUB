"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { buildPartnerColumns } from "../configs/partner.columns";
import type { PartnerSortBy } from "../constants/partner.constants";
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

/** Cột chữ mặc định sắp A→Z; cột ngày mặc định mới nhất trước. */
const INITIAL_DIRECTION: Record<PartnerSortBy, "asc" | "desc"> = {
  name: "asc",
  code: "asc",
  createdAt: "desc",
  updatedAt: "desc",
};

export const usePartnerListController = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const tPartners = useTranslations("partners");
  const tFields = useTranslations("partners.fields");
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");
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

  const toggleSort = useCallback(
    (field: PartnerSortBy) => {
      const nextDir =
        params.sortBy === field
          ? ({ asc: "desc", desc: "asc" } as const)[params.sortDir]
          : INITIAL_DIRECTION[field];
      void setParams({ sortBy: field, sortDir: nextDir, page: 1 });
    },
    [params.sortBy, params.sortDir, setParams],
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

  const columns = useMemo(
    () =>
      buildPartnerColumns({
        tFields: (key) => tFields(key),
        tType: (value) => tTypes(value),
        tStatus: (value) => tStatus(value),
        sort: { by: params.sortBy, dir: params.sortDir, onToggle: toggleSort },
        canUpdate,
        canDelete,
        onEdit: (record) => router.push(PATHS.PARTNERS.DETAIL(record.id)),
        onDelete: handleRequestDelete,
      }),
    [
      canDelete,
      canUpdate,
      handleRequestDelete,
      params.sortBy,
      params.sortDir,
      router,
      tFields,
      tStatus,
      tTypes,
      toggleSort,
    ],
  );

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data?.items ?? [],
    columns,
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
