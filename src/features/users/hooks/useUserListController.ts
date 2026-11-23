"use client";

import { createElement, useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CirclePause, CirclePlay } from "lucide-react";
import { roleQueries } from "@/features/roles";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm, type RowActionItem } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { buildUserColumns } from "../configs/user.columns";
import { isSystemUserId, toUserStatusParam } from "../constants/user.constants";
import { userKeys, userQueries } from "../queries/user.queries";
import { deleteUser, getUserById, updateUser } from "../services/user.service";
import type { UserListItem } from "../types/user.type";
import { filterAssignableRoles, resolveAssignedRoleId } from "../utils/user.roles";
import { useUserSearchParams } from "./useUserSearchParams";

export const useUserListController = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations("users");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const currentUserId = useAuthStore((s) => s.user?.id);
  const { params, setParams, activeFilterCount } = useUserSearchParams();

  const [isFilterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [draftStatus, setDraftStatus] = useState("");
  const [draftRoleId, setDraftRoleId] = useState("");

  const canReadRoles = can("Role.ReadAll");
  const canUpdate = can("User.Update");
  const canDelete = can("User.Delete");
  const canView = can("User.Read") || canUpdate;

  const queryParams = useMemo(
    () => ({
      q: params.q || undefined,
      status: toUserStatusParam(params.status),
      roleId: params.roleId ? Number(params.roleId) : undefined,
      page: params.page,
      pageSize: params.pageSize,
    }),
    [params.page, params.pageSize, params.q, params.roleId, params.status],
  );
  const query = useQuery(userQueries.list(queryParams));

  const rolesQuery = useQuery({
    ...roleQueries.list({ isActive: true, page: 1, pageSize: 100 }),
    enabled: canReadRoles,
    refetchOnMount: "always",
  });

  const roleOptions = useMemo(() => {
    const items = filterAssignableRoles(rolesQuery.data?.items ?? []);
    return items.map((role) => ({ value: String(role.id), label: role.name }));
  }, [rolesQuery.data?.items]);

  const openCreate = useCallback(() => router.push(PATHS.USERS.CREATE), [router]);
  const openDetail = useCallback(
    (record: UserListItem) => {
      if (!canView) return;
      router.push(PATHS.USERS.DETAIL(record.id));
    },
    [canView, router],
  );

  const toggleStatus = useCallback(
    async (record: UserListItem) => {
      if (isSystemUserId(record.id)) return;
      const detailRes = await getUserById(record.id);
      if (!handleApiResponse(detailRes, { showSuccess: false })) return;
      const detail = detailRes.data;
      if (!detail) return;

      const catalog = rolesQuery.data?.items ?? [];
      const resolved = resolveAssignedRoleId(detail.userRoles, catalog);
      if (!resolved.roleId || detail.managerId == null || detail.managerId <= 0) {
        router.push(PATHS.USERS.DETAIL(record.id));
        return;
      }

      const nextStatus = !record.status;
      const run = async () => {
        const res = await updateUser(record.id, {
          firstName: detail.firstName,
          lastName: detail.lastName,
          managerId: detail.managerId!,
          status: nextStatus,
          roleIds: [resolved.roleId!],
          phoneNumber: detail.phoneNumber,
        });
        if (handleApiResponse(res)) {
          await queryClient.invalidateQueries({ queryKey: userKeys.all });
        }
      };

      if (!nextStatus) {
        confirmDestructive({
          title: t("disableTitle", { name: record.fullName }),
          description: t("disableDescription"),
          onConfirm: () => void run(),
        });
        return;
      }
      await run();
    },
    [confirmDestructive, queryClient, rolesQuery.data?.items, router, t],
  );

  const requestDelete = useCallback(
    (record: UserListItem) => {
      if (isSystemUserId(record.id) || String(record.id) === currentUserId) return;
      confirmDestructive({
        title: t("deleteTitle", { name: record.fullName }),
        description: t("deleteDescription"),
        onConfirm: async () => {
          const res = await deleteUser(record.id);
          if (handleApiResponse(res)) {
            const remaining = (query.data?.total ?? 1) - 1;
            const lastPage = Math.max(1, Math.ceil(remaining / params.pageSize));
            if (params.page > lastPage) {
              await setParams({ page: lastPage });
            }
            await queryClient.invalidateQueries({ queryKey: userKeys.all });
          }
        },
      });
    },
    [
      confirmDestructive,
      currentUserId,
      params.page,
      params.pageSize,
      query.data?.total,
      queryClient,
      setParams,
      t,
    ],
  );

  const rowActions = useCallback(
    (record: UserListItem) => {
      const systemUser = isSystemUserId(record.id);
      const isSelf = String(record.id) === currentUserId;
      const extraActions: RowActionItem[] =
        canUpdate && !systemUser
          ? [
              {
                key: "toggle-status",
                label: record.status ? t("actions.disable") : t("actions.enable"),
                icon: createElement(record.status ? CirclePause : CirclePlay, {
                  className: "size-3.5",
                }),
                onSelect: () => void toggleStatus(record),
              },
            ]
          : [];
      return {
        onEdit: () => openDetail(record),
        readOnly: !canUpdate || systemUser,
        extraActions,
        onDelete: canDelete && !systemUser && !isSelf ? () => requestDelete(record) : undefined,
      };
    },
    [canDelete, canUpdate, currentUserId, openDetail, requestDelete, t, toggleStatus],
  );

  const statusLabel = useCallback(
    (verified: boolean) => (verified ? t("status.verified") : t("status.disabled")),
    [t],
  );

  const columns = useMemo(
    () =>
      buildUserColumns({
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
    roleOptions,
    canReadRoles,
    openCreate,
    openDetail,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draftStatus,
    setDraftStatus,
    draftRoleId,
    setDraftRoleId,
    openFilterDrawer: () => {
      setDraftStatus(params.status);
      setDraftRoleId(params.roleId);
      setFilterDrawerOpen(true);
    },
    applyFilterDraft: () => void setParams({ status: draftStatus, roleId: draftRoleId, page: 1 }),
    clearFilterDraft: () => {
      setDraftStatus("");
      setDraftRoleId("");
      void setParams({ status: "", roleId: "", page: 1 });
    },
  };
};
