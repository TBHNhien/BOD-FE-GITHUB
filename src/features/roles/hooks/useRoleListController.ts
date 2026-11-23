"use client";

import { createElement, useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CirclePause, CirclePlay } from "lucide-react";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm, type RowActionItem } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { buildRoleColumns } from "../configs/role.columns";
import { isSystemRoleCode, toIsActiveParam } from "../constants/role.constants";
import { roleKeys, roleQueries } from "../queries/role.queries";
import { deleteRole, updateRole } from "../services/role.service";
import type { RoleListItem } from "../types/role.type";
import { useRoleSearchParams } from "./useRoleSearchParams";

export const useRoleListController = () => {
  const router = useRouter();
  const locale = useLocale();
  const queryClient = useQueryClient();
  const t = useTranslations("roles");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const { params, setParams, activeFilterCount } = useRoleSearchParams();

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
  const query = useQuery(roleQueries.list(queryParams));

  const canUpdate = can("Role.Update");
  const canDelete = can("Role.Delete");
  const canView = can("Role.Read") || canUpdate;

  const openCreate = useCallback(() => router.push(PATHS.ROLES.CREATE), [router]);
  const openDetail = useCallback(
    (record: RoleListItem) => {
      if (!canView) return;
      router.push(PATHS.ROLES.DETAIL(record.id));
    },
    [canView, router],
  );

  /** PATCH metadata only — không gửi `selectedPolicyIds` để giữ nguyên quyền. */
  const toggleActive = useCallback(
    async (record: RoleListItem) => {
      const res = await updateRole(record.id, {
        name: record.name,
        nameEn: record.nameEn,
        description: null,
        isActive: !record.isActive,
      });
      if (handleApiResponse(res)) {
        await queryClient.invalidateQueries({ queryKey: roleKeys.all });
      }
    },
    [queryClient],
  );

  const requestDelete = useCallback(
    (record: RoleListItem) => {
      confirmDestructive({
        title: t("deleteTitle", { name: record.name }),
        description: t("deleteDescription"),
        onConfirm: async () => {
          const res = await deleteRole(record.id);
          if (handleApiResponse(res)) {
            const remaining = (query.data?.total ?? 1) - 1;
            const lastPage = Math.max(1, Math.ceil(remaining / params.pageSize));
            if (params.page > lastPage) {
              await setParams({ page: lastPage });
            }
            await queryClient.invalidateQueries({ queryKey: roleKeys.all });
          }
        },
      });
    },
    [
      confirmDestructive,
      params.page,
      params.pageSize,
      query.data?.total,
      queryClient,
      setParams,
      t,
    ],
  );

  const localeName = useCallback(
    (record: RoleListItem) => (locale === "en" ? record.nameEn || record.name : record.name),
    [locale],
  );

  const rowActions = useCallback(
    (record: RoleListItem) => {
      const systemRole = isSystemRoleCode(record.code);
      const extraActions: RowActionItem[] =
        canUpdate && !systemRole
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
        onEdit: () => openDetail(record),
        readOnly: !canUpdate || systemRole,
        extraActions,
        onDelete: canDelete && !systemRole ? () => requestDelete(record) : undefined,
      };
    },
    [canDelete, canUpdate, openDetail, requestDelete, t, toggleActive],
  );

  const statusLabel = useCallback(
    (isActive: boolean) => (isActive ? t("status.active") : t("status.inactive")),
    [t],
  );

  const columns = useMemo(
    () =>
      buildRoleColumns({
        tFields: (key) => t(`fields.${key}`),
        statusLabel,
        localeName,
        rowActions,
      }),
    [localeName, rowActions, statusLabel, t],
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
    localeName,
    openCreate,
    openDetail,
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
