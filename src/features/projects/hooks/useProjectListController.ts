"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm } from "@/shared/components";
import { finalizeNumericText } from "@/shared/utils/numeric-text";
import {
  isClosedLifecycleStatus,
  isLifecycleStatus,
  isScheduleStatus,
  LIFECYCLE_COUNT_KEY,
  PROJECT_LIFECYCLE_LIST,
  type ProjectLifecycleStatus,
} from "../constants/project.constants";
import { useProjectScope } from "../context/project-scope";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { deleteProject, updateProjectStatus } from "../services/project.service";
import { useProjectUiStore } from "../stores/useProjectUiStore";
import type {
  MovingProject,
  ProjectFilterDraft,
  ProjectKanbanFilters,
  ProjectListItem,
  ProjectStatusCounts,
} from "../types/project.type";
import { useProjectSearchParams } from "./useProjectSearchParams";

export type PendingStatusChange = {
  project: ProjectListItem;
  nextStatus: ProjectLifecycleStatus;
};

const EMPTY_DRAFT: ProjectFilterDraft = {
  status: "",
  scheduleStatus: "",
  industryId: "",
  provinceId: "",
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
  const queryClient = useQueryClient();
  const tProjects = useTranslations("projects");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const { isDigitalTransformation } = useProjectScope();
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
      // Mỗi mục chỉ đọc nhóm của mình; tỉnh chỉ có ở mục Chuyển đổi số.
      isDigitalTransformation,
      provinceId: isDigitalTransformation ? positiveId(params.province) : undefined,
      fromDate: params.from,
      toDate: params.to,
    }),
    [isDigitalTransformation, params],
  );

  const sharedFilters = useMemo(
    () => ({
      ...countFilters,
      minContractRevenue: params.minRevenue || undefined,
      maxContractRevenue: params.maxRevenue || undefined,
    }),
    [countFilters, params.maxRevenue, params.minRevenue],
  );

  const kanbanFilters: ProjectKanbanFilters = sharedFilters;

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
  // Các dự án đang chờ BE xác nhận đổi trạng thái, mới nhất đứng đầu: thẻ nằm sẵn ở cột đích, các thẻ khác
  // vẫn chuyển tiếp được. Không tự tính số đếm, mọi con số đều do BE trả về.
  const [moves, setMoves] = useState<readonly MovingProject[]>([]);
  // Số đếm BE trả về ngay trước khi bắt đầu chuyển. Giữ nguyên số này trong lúc chờ để số đếm và thẻ
  // cùng đổi một lượt khi dữ liệu mới về (hai request không về cùng lúc).
  const [countsBeforeMove, setCountsBeforeMove] = useState<ProjectStatusCounts | undefined>();

  const openFilterDrawer = useCallback(() => {
    setDraft({
      status: params.status,
      scheduleStatus: params.schedule,
      industryId: params.industry,
      provinceId: params.province,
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
      province: draft.provinceId,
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
      province: "",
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
    draft.provinceId ||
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
          const res = await deleteProject(record.id, record.projectRevision ?? 0);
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
  const [pendingStatusChange, setPendingStatusChange] = useState<PendingStatusChange | null>(null);

  const applyStatusChange = useCallback(
    async (
      project: ProjectListItem,
      nextStatus: ProjectLifecycleStatus,
      reason: string | null,
    ): Promise<boolean> => {
      if (project.status === nextStatus || moves.some((move) => move.project.id === project.id)) {
        return false;
      }
      if (moves.length === 0) setCountsBeforeMove(countsQuery.data);
      const move: MovingProject = { project, to: nextStatus, isSaved: false };
      let isSaved = false;
      setMoves((current) => [move, ...current]);
      try {
        const res = await updateProjectStatus(project.id, {
          status: nextStatus,
          expectedProjectRevision: project.projectRevision ?? 0,
          reason,
        });
        if (handleApiResponse(res, { successMessage: tProjects("statusMoved") })) {
          isSaved = true;
          // Đợi dữ liệu thật về xong mới mở khoá thẻ: lần chuyển sau cần `projectRevision` mới.
          await queryClient.invalidateQueries({ queryKey: projectKeys.all });
        }
        return isSaved;
      } finally {
        setMoves((current) => {
          const next = isSaved
            ? current.map((other) => (other === move ? { ...move, isSaved } : other))
            : current.filter((other) => other !== move);
          // Lần lưu sau huỷ lượt tải lại của lần trước: giữ thẻ đã lưu ở cột mới tới khi lưu hết, để không nhảy về cột cũ.
          return next.every((other) => other.isSaved) ? [] : next;
        });
      }
    },
    [countsQuery.data, moves, queryClient, tProjects],
  );

  const handleQuickStatusChange = useCallback(
    async (project: ProjectListItem, nextStatus: ProjectLifecycleStatus) => {
      if (project.status === nextStatus) return;
      // Dự án đã đóng: hỏi lý do trước (kéo thả hoặc nút chuyển trên Kanban).
      if (isClosedLifecycleStatus(project.status)) {
        setPendingStatusChange({ project, nextStatus });
        return;
      }
      await applyStatusChange(project, nextStatus, null);
    },
    [applyStatusChange],
  );

  const confirmPendingStatusChange = useCallback(
    async (reason: string) => {
      if (!pendingStatusChange) return false;
      const ok = await applyStatusChange(
        pendingStatusChange.project,
        pendingStatusChange.nextStatus,
        reason,
      );
      if (ok) setPendingStatusChange(null);
      return ok;
    },
    [applyStatusChange, pendingStatusChange],
  );

  const cancelPendingStatusChange = useCallback(() => {
    setPendingStatusChange(null);
  }, []);

  const kanbanError = countsQuery.error;
  const kanbanLoading = countsQuery.isLoading;
  const statusCounts: ProjectStatusCounts | undefined =
    moves.length > 0 && countsBeforeMove ? countsBeforeMove : countsQuery.data;
  const kanbanEmpty = PROJECT_LIFECYCLE_LIST.every(
    (status) => (statusCounts?.[LIFECYCLE_COUNT_KEY[status]] ?? 0) === 0,
  );

  const refetchKanban = useCallback(() => {
    void countsQuery.refetch();
    void queryClient.refetchQueries({ queryKey: projectKeys.kanbanColumns() });
  }, [countsQuery, queryClient]);

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data?.items ?? [],
    kanbanFilters,
    moves,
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
    pendingStatusChange,
    confirmPendingStatusChange,
    cancelPendingStatusChange,
    requestDelete,
  };
};
