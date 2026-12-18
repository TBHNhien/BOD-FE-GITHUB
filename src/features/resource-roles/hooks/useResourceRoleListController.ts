"use client";

import { createElement, useCallback, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CirclePause, CirclePlay } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm, type RowActionItem } from "@/shared/components";
import { toIsActiveParam } from "../constants/resource-role.constants";
import {
  refreshResourceRoleConsumers,
  resourceRoleQueries,
} from "../queries/resource-role.queries";
import { toResourceRoleFormValues, toResourceRoleUpsert } from "../schemas/resource-role.schema";
import { deleteResourceRole, updateResourceRole } from "../services/resource-role.service";
import type { ResourceRole } from "../types/resource-role.type";
import { useResourceRoleSearchParams } from "./useResourceRoleSearchParams";

export interface ResourceRoleDrawerState {
  open: boolean;
  record: ResourceRole | null;
}

export const useResourceRoleListController = () => {
  const queryClient = useQueryClient();
  const t = useTranslations("resourceRoles");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const { params, setParams, activeFilterCount } = useResourceRoleSearchParams();

  const [drawer, setDrawer] = useState<ResourceRoleDrawerState>({ open: false, record: null });
  const [isFilterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [draftStatus, setDraftStatus] = useState("");

  const queryParams = useMemo(
    () => ({ q: params.q || undefined, isActive: toIsActiveParam(params.status) }),
    [params.q, params.status],
  );
  const query = useQuery(resourceRoleQueries.list(queryParams));

  const canUpdate = can("ResourceRole.Update");
  const canDelete = can("ResourceRole.Delete");

  const openCreate = useCallback(() => setDrawer({ open: true, record: null }), []);
  const openEdit = useCallback((record: ResourceRole) => setDrawer({ open: true, record }), []);
  const setDrawerOpen = useCallback(
    (open: boolean) => setDrawer((prev) => ({ ...prev, open })),
    [],
  );

  /** PUT thay toàn bộ — gửi lại đủ các trường hiện có, chỉ đổi `isActive`. */
  const toggleActive = useCallback(
    async (record: ResourceRole) => {
      const payload = toResourceRoleUpsert({
        ...toResourceRoleFormValues(record),
        isActive: !record.isActive,
      });
      const res = await updateResourceRole(record.id, payload);
      const message = record.isActive ? t("deactivatedSuccess") : t("activatedSuccess");
      if (handleApiResponse(res, { successMessage: message })) {
        await refreshResourceRoleConsumers(queryClient);
      }
    },
    [queryClient, t],
  );

  const requestDelete = useCallback(
    (record: ResourceRole) => {
      confirmDestructive({
        title: t("deleteTitle", { name: record.name }),
        description: t("deleteDescription"),
        onConfirm: async () => {
          const res = await deleteResourceRole(record.id);
          if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
            await refreshResourceRoleConsumers(queryClient);
          }
        },
      });
    },
    [confirmDestructive, queryClient, t],
  );

  const rowActions = useCallback(
    (record: ResourceRole) => {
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
      // Đang gán cho dự án thì BE chặn xoá (409) — ẩn Xoá, chỉ cho "Ngừng sử dụng".
      const deletable = canDelete && record.assignedProjectCount === 0;
      return {
        onEdit: () => openEdit(record),
        readOnly: !canUpdate,
        extraActions,
        onDelete: deletable ? () => requestDelete(record) : undefined,
      };
    },
    [canDelete, canUpdate, openEdit, requestDelete, t, toggleActive],
  );

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data ?? [],
    rowActions,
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
    applyFilterDraft: () => void setParams({ status: draftStatus }),
    clearFilterDraft: () => {
      setDraftStatus("");
      void setParams({ status: "" });
    },
  };
};
