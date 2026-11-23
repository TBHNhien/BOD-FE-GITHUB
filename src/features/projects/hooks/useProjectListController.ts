"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { finalizeNumericText } from "@/shared/utils/numeric-text";
import { buildProjectColumns } from "../configs/project.columns";
import {
  isLifecycleStatus,
  isScheduleStatus,
  LIFECYCLE_COUNT_KEY,
  PROJECT_LIFECYCLE_LIST,
  type ProjectLifecycleStatus,
} from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { deleteProject, updateProjectStatus } from "../services/project.service";
import { useProjectUiStore } from "../stores/useProjectUiStore";
import type {
  ProjectFilterDraft,
  ProjectListItem,
  ProjectStatusCounts,
} from "../types/project.type";
import { useProjectSearchParams } from "./useProjectSearchParams";

const EMPTY_DRAFT: ProjectFilterDraft = {
  status: "",
  scheduleStatus: "",
  industryId: "",
  managerUserId: "",
  from: "",
  to: "",
  minRevenue: "",
  maxRevenue: "",
};

const positiveId = (raw: string): number | undefined => {
  const value = Number(raw);
  if (!Number.isInteger(value) || value <= 0) return undefined;
  return value;
};

/** Ô lọc doanh thu nhập theo đồng (`1.000.000.000`) nên giữ nguyên chuỗi số chuẩn trên URL. */
const revenueParam = (raw: string): string => {
  const value = finalizeNumericText(raw);
  return Number(value) > 0 ? value : "";
};

const revenueDraft = (raw: string): string => finalizeNumericText(raw.replace(/.0+$/, ""));

export const useProjectListController = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const tProjects = useTranslations("projects");
  const tFields = useTranslations("projects.fields");
  const tStatus = useTranslations("projects.status");
  const tSchedule = useTranslations("projects.schedule");
  const tMeta = useTranslations("projects.listMeta");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const { params, setParams, activeFilterCount } = useProjectSearchParams();
  const isFilterDrawerOpen = useProjectUiStore((s) => s.isFilterDrawerOpen);
  const setFilterDrawerOpen = useProjectUiStore((s) => s.setFilterDrawerOpen);
  const [draft, setDraft] = useState<ProjectFilterDraft>(EMPTY_DRAFT);

  const countFilters = useMemo(
    () => ({
      q: params.q || undefined,
      scheduleStatus: isScheduleStatus(params.schedule) ? params.schedule : undefined,
      managerUserId: positiveId(params.manager),
      industryId: positiveId(params.industry),
      fromDate: params.from,
      toDate: params.to,
    }),
    [params],
  );

  const sharedFilters = useMemo(
    () => ({
      ...countFilters,
      minContractRevenue: params.minRevenue || undefined,
      maxContractRevenue: params.maxRevenue || undefined,
    }),
    [countFilters, params.maxRevenue, params.minRevenue],
  );

  const tableParams = useMemo(
    () => ({
      ...sharedFilters,
      status: isLifecycleStatus(params.status) ? params.status : undefined,
      page: params.page,
      pageSize: Math.min(100, Math.max(1, params.pageSize)),
    }),
    [params.page, params.pageSize, params.status, sharedFilters],
  );

  const isKanban = params.view === "kanban";
  const query = useQuery({ ...projectQueries.list(tableParams), enabled: !isKanban });
  const countsQuery = useQuery({ ...projectQueries.counts(countFilters), enabled: isKanban });
  const columnQueries = useQueries({
    queries: PROJECT_LIFECYCLE_LIST.map((status) => ({
      ...projectQueries.list({ ...sharedFilters, status, page: 1, pageSize: 10 }),
      enabled: isKanban,
    })),
  });

  // Thẻ vừa kéo sang cột khác: hiển thị ngay ở cột mới trong lúc chờ BE, lỗi thì tự trả về chỗ cũ.
  const [pendingMoves, setPendingMoves] = useState<Record<number, ProjectLifecycleStatus>>({});

  const kanbanColumns = useMemo(() => {
    const columns = {} as Record<ProjectLifecycleStatus, ProjectListItem[]>;
    PROJECT_LIFECYCLE_LIST.forEach((status) => {
      columns[status] = [];
    });
    // Các cột tải lại vào lúc khác nhau nên một dự án có thể tạm thời có mặt ở hai cột — chỉ giữ một bản.
    const placed = new Set<number>();
    const movedFirst: ProjectListItem[] = [];
    for (const column of columnQueries) {
      for (const item of column.data?.items ?? []) {
        if (placed.has(item.id)) continue;
        placed.add(item.id);
        const target = pendingMoves[item.id];
        if (target && target !== item.status) movedFirst.push({ ...item, status: target });
        else columns[item.status].push(item);
      }
    }
    for (const item of movedFirst.reverse()) columns[item.status].unshift(item);
    return columns;
  }, [columnQueries, pendingMoves]);

  const openFilterDrawer = useCallback(() => {
    setDraft({
      status: params.status,
      scheduleStatus: params.schedule,
      industryId: params.industry,
      managerUserId: params.manager,
      from: params.from ?? "",
      to: params.to ?? "",
      minRevenue: revenueDraft(params.minRevenue),
      maxRevenue: revenueDraft(params.maxRevenue),
    });
    setFilterDrawerOpen(true);
  }, [params, setFilterDrawerOpen]);

  const applyFilterDraft = useCallback(() => {
    void setParams({
      status: draft.status,
      schedule: draft.scheduleStatus,
      industry: draft.industryId,
      manager: draft.managerUserId,
      from: draft.from || null,
      to: draft.to || null,
      minRevenue: revenueParam(draft.minRevenue),
      maxRevenue: revenueParam(draft.maxRevenue),
      page: 1,
    });
  }, [draft, setParams]);

  const clearFilterDraft = useCallback(() => {
    setDraft(EMPTY_DRAFT);
    void setParams({
      status: "",
      schedule: "",
      industry: "",
      manager: "",
      from: null,
      to: null,
      minRevenue: "",
      maxRevenue: "",
      page: 1,
    });
  }, [setParams]);

  const hasActiveDraft = Boolean(
    draft.status ||
    draft.scheduleStatus ||
    draft.industryId ||
    draft.managerUserId ||
    draft.from ||
    draft.to ||
    Number(draft.minRevenue || "0") > 0 ||
    Number(draft.maxRevenue || "0") > 0,
  );

  const requestDelete = useCallback(
    (record: ProjectListItem) => {
      confirmDestructive({
        onConfirm: async () => {
          const res = await deleteProject(record.id);
          if (handleApiResponse(res, { successMessage: tProjects("deletedSuccess") })) {
            await queryClient.invalidateQueries({ queryKey: projectKeys.all });
          }
        },
      });
    },
    [confirmDestructive, queryClient, tProjects],
  );

  const canUpdate = can("Project.Update");
  const canDelete = can("Project.Delete");

  const columns = useMemo(
    () =>
      buildProjectColumns({
        tFields: (key) => tFields(key as "code"),
        tStatus: (status) => tStatus(status),
        tSchedule: (status) => tSchedule(status),
        tMeta: (key, values) => tMeta(key, values),
        canUpdate,
        canDelete,
        onEdit: (record) => router.push(PATHS.PROJECTS.DETAIL(record.id)),
        onDelete: requestDelete,
      }),
    [canDelete, canUpdate, requestDelete, router, tFields, tMeta, tSchedule, tStatus],
  );

  const handleQuickStatusChange = useCallback(
    async (project: ProjectListItem, nextStatus: ProjectLifecycleStatus) => {
      if (project.status === nextStatus) return;
      setPendingMoves((prev) => ({ ...prev, [project.id]: nextStatus }));
      try {
        const res = await updateProjectStatus(project.id, { status: nextStatus });
        if (handleApiResponse(res, { successMessage: tProjects("statusMoved") })) {
          await queryClient.invalidateQueries({ queryKey: projectKeys.all });
        }
      } finally {
        setPendingMoves((prev) => {
          const { [project.id]: _done, ...rest } = prev;
          return rest;
        });
      }
    },
    [queryClient, tProjects],
  );

  // Số đếm trên đầu cột theo vị trí tạm của các thẻ đang di chuyển.
  const adjustedCounts = useMemo(() => {
    if (!countsQuery.data) return countsQuery.data;
    const next = { ...countsQuery.data };
    PROJECT_LIFECYCLE_LIST.forEach((status, index) => {
      for (const item of columnQueries[index]?.data?.items ?? []) {
        const target = pendingMoves[item.id];
        if (!target || target === item.status) continue;
        next[LIFECYCLE_COUNT_KEY[item.status]] -= 1;
        next[LIFECYCLE_COUNT_KEY[target]] += 1;
      }
    });
    return next;
  }, [columnQueries, countsQuery.data, pendingMoves]);

  const kanbanError = countsQuery.error ?? columnQueries.find((column) => column.error)?.error;
  const kanbanLoading = countsQuery.isLoading || columnQueries.some((column) => column.isLoading);
  const statusCounts: ProjectStatusCounts | undefined = adjustedCounts;
  const kanbanEmpty = PROJECT_LIFECYCLE_LIST.every(
    (status) => (statusCounts?.[LIFECYCLE_COUNT_KEY[status]] ?? 0) === 0,
  );

  const refetchKanban = useCallback(() => {
    void countsQuery.refetch();
    for (const column of columnQueries) {
      void column.refetch();
    }
  }, [columnQueries, countsQuery]);

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data?.items ?? [],
    columns,
    kanbanColumns,
    statusCounts,
    kanbanLoading,
    kanbanError,
    kanbanEmpty,
    refetchKanban,
    canUpdate,
    canDelete,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    handleQuickStatusChange,
    requestDelete,
  };
};
