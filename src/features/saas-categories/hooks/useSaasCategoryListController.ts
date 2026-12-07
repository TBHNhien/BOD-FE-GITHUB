"use client";

import { createElement, useCallback, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CirclePause, CirclePlay } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm, type RowActionItem } from "@/shared/components";
import {
  refreshSaasCategoryConsumers,
  saasCategoryQueries,
} from "../queries/saas-category.queries";
import { toSaasCategoryFormValues, toSaasCategoryWrite } from "../schemas/saas-category.schema";
import { deleteSaasCategory, updateSaasCategory } from "../services/saas-category.service";
import type { SaasCategoryRecord } from "../types/saas-category.type";
import { toCategoryIsActive, useSaasCategorySearchParams } from "./useSaasCategorySearchParams";

export interface SaasCategoryDrawerState {
  open: boolean;
  record: SaasCategoryRecord | null;
}

export const useSaasCategoryListController = () => {
  const queryClient = useQueryClient();
  const t = useTranslations("saasCategories");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const { params, setParams, activeFilterCount } = useSaasCategorySearchParams();
  const [drawer, setDrawer] = useState<SaasCategoryDrawerState>({ open: false, record: null });
  const [isFilterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [draftStatus, setDraftStatus] = useState("");

  const queryParams = useMemo(
    () => ({
      q: params.q || undefined,
      isActive: toCategoryIsActive(params.status),
    }),
    [params.q, params.status],
  );
  const query = useQuery(saasCategoryQueries.list(queryParams));
  const canUpdate = can("SaasCategory.Update");
  const canDelete = can("SaasCategory.Delete");

  const openCreate = useCallback(() => setDrawer({ open: true, record: null }), []);
  const openEdit = useCallback(
    (record: SaasCategoryRecord) => setDrawer({ open: true, record }),
    [],
  );
  const setDrawerOpen = useCallback(
    (open: boolean) => setDrawer((prev) => ({ ...prev, open })),
    [],
  );

  const toggleActive = useCallback(
    async (record: SaasCategoryRecord) => {
      const payload = toSaasCategoryWrite({
        ...toSaasCategoryFormValues(record),
        isActive: !record.isActive,
      });
      const res = await updateSaasCategory(record.id, payload);
      const message = record.isActive ? t("deactivatedSuccess") : t("activatedSuccess");
      if (handleApiResponse(res, { successMessage: message })) {
        await refreshSaasCategoryConsumers(queryClient);
      }
    },
    [queryClient, t],
  );

  const requestDelete = useCallback(
    (record: SaasCategoryRecord) => {
      confirmDestructive({
        title: t("deleteTitle", { name: record.name }),
        description: t("deleteDescription"),
        onConfirm: async () => {
          const res = await deleteSaasCategory(record.id);
          if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
            await refreshSaasCategoryConsumers(queryClient);
          }
        },
      });
    },
    [confirmDestructive, queryClient, t],
  );

  const rowActions = useCallback(
    (record: SaasCategoryRecord) => {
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
        readOnly: !canUpdate,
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
  const sortLabel = useCallback((order: number) => t("sortLabel", { order }), [t]);

  const openFilterDrawer = useCallback(() => {
    setDraftStatus(params.status);
    setFilterDrawerOpen(true);
  }, [params.status]);

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data ?? [],
    rowActions,
    statusLabel,
    sortLabel,
    drawer,
    openCreate,
    openEdit,
    setDrawerOpen,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draftStatus,
    setDraftStatus,
    openFilterDrawer,
    applyFilterDraft: () => {
      void setParams({ status: draftStatus });
      setFilterDrawerOpen(false);
    },
    clearFilterDraft: () => setDraftStatus(""),
  };
};
