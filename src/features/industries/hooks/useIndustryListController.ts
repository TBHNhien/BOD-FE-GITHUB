"use client";

import { createElement, useCallback, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CirclePause, CirclePlay } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm, type RowActionItem } from "@/shared/components";
import { buildIndustryColumns } from "../configs/industry.columns";
import { toIsActiveParam } from "../constants/industry.constants";
import { industryQueries, refreshIndustryConsumers } from "../queries/industry.queries";
import { toIndustryFormValues, toIndustryUpsert } from "../schemas/industry.schema";
import { deleteIndustry, updateIndustry } from "../services/industry.service";
import type { IndustryRecord } from "../types/industry.type";
import { useIndustrySearchParams } from "./useIndustrySearchParams";

export interface IndustryDrawerState {
  open: boolean;
  record: IndustryRecord | null;
}

export const useIndustryListController = () => {
  const queryClient = useQueryClient();
  const t = useTranslations("industries");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const { params, setParams, activeFilterCount } = useIndustrySearchParams();

  const [drawer, setDrawer] = useState<IndustryDrawerState>({ open: false, record: null });
  const [isFilterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [draftStatus, setDraftStatus] = useState("");

  const queryParams = useMemo(
    () => ({
      q: params.q || undefined,
      isActive: toIsActiveParam(params.status),
      page: params.page,
      pageSize: params.pageSize,
    }),
    [params.page, params.pageSize, params.q, params.status],
  );
  const query = useQuery(industryQueries.list(queryParams));

  const canUpdate = can("Industry.Update");
  const canDelete = can("Industry.Delete");

  const openCreate = useCallback(() => setDrawer({ open: true, record: null }), []);
  const openEdit = useCallback((record: IndustryRecord) => setDrawer({ open: true, record }), []);
  const setDrawerOpen = useCallback(
    (open: boolean) => setDrawer((prev) => ({ ...prev, open })),
    [],
  );

  /** PUT thay toàn bộ — gửi lại đủ mã/tên/mô tả hiện có, chỉ đổi `isActive`. */
  const toggleActive = useCallback(
    async (record: IndustryRecord) => {
      const payload = toIndustryUpsert({
        ...toIndustryFormValues(record),
        isActive: !record.isActive,
      });
      const res = await updateIndustry(record.id, payload);
      const message = record.isActive ? t("deactivatedSuccess") : t("activatedSuccess");
      if (handleApiResponse(res, { successMessage: message })) {
        await refreshIndustryConsumers(queryClient);
      }
    },
    [queryClient, t],
  );

  const requestDelete = useCallback(
    (record: IndustryRecord) => {
      confirmDestructive({
        title: t("deleteTitle", { name: record.name }),
        description: t("deleteDescription"),
        onConfirm: async () => {
          const res = await deleteIndustry(record.id);
          if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
            await refreshIndustryConsumers(queryClient);
          }
        },
      });
    },
    [confirmDestructive, queryClient, t],
  );

  const rowActions = useCallback(
    (record: IndustryRecord) => {
      const extraActions: RowActionItem[] = canUpdate
        ? [
            {
              key: "toggle-active",
              label: record.isActive ? t("actions.deactivate") : t("actions.activate"),
              icon: createElement(record.isActive ? CirclePause : CirclePlay, {
                className: "size-3.5",
              }),
              onSelect: () => void toggleActive(record),
            },
          ]
        : [];
      return {
        onEdit: () => openEdit(record),
        editLabel: canUpdate ? undefined : t("actions.view"),
        extraActions,
        onDelete: canDelete ? () => requestDelete(record) : undefined,
      };
    },
    [canDelete, canUpdate, openEdit, requestDelete, t, toggleActive],
  );

  const statusLabel = useCallback(
    (isActive: boolean) => (isActive ? t("status.active") : t("status.inactive")),
    [t],
  );

  const columns = useMemo(
    () =>
      buildIndustryColumns({
        tFields: (key) => t(`fields.${key}`),
        statusLabel,
        rowActions,
      }),
    [rowActions, statusLabel, t],
  );

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data?.items ?? [],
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
    openFilterDrawer: () => {
      setDraftStatus(params.status);
      setFilterDrawerOpen(true);
    },
    applyFilterDraft: () => void setParams({ status: draftStatus, page: 1 }),
    clearFilterDraft: () => {
      setDraftStatus("");
      void setParams({ status: "", page: 1 });
    },
  };
};
