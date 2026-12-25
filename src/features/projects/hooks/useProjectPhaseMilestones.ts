"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { parseAsInteger, useQueryState } from "nuqs";
import type { ProjectPhaseStatus } from "../constants/project.constants";
import { projectQueries } from "../queries/project.queries";
import type { ProjectMilestonesResult, ProjectOverview } from "../types/project-dossier.type";

export interface MilestonePhaseOption {
  id: number;
  code: string;
  name: string;
  /** Trạng thái giai đoạn BE trả; tô màu mũi tên giai đoạn ở Tiến Trình trang 360. */
  status: ProjectPhaseStatus;
}

const EMPTY_PHASES: MilestonePhaseOption[] = [];

/**
 * Tiến Trình theo giai đoạn (FE_PROJECT_PHASE_MILESTONES_CONTRACT.md) cho trang 360 (chỉ xem, mỗi giai đoạn một mũi tên).
 * Form sửa nằm trong từng thẻ giai đoạn (`ProjectPhaseMilestones`), không dùng hook này.
 * - Danh sách = `overview.phases[].phase` (BE đã sắp theo `sequence`, bỏ dòng Tài chính chung).
 * - Mặc định = `overview.milestonePhaseId`; giai đoạn đang chọn nằm trên URL `?milestonePhase=` (bỏ khi là mặc định).
 *   ID trên URL không còn trong danh sách (giai đoạn bị xoá, link cũ) → quay về mặc định.
 * - Giai đoạn mặc định lấy luôn 5 mốc trong overview làm `initialData` (không gọi GET thêm); chọn giai đoạn khác mới GET.
 */
export const useProjectPhaseMilestones = (
  projectId: string,
  overview: ProjectOverview | undefined,
  overviewUpdatedAt?: number,
) => {
  const [phaseParam, setPhaseParam] = useQueryState(
    "milestonePhase",
    parseAsInteger.withOptions({ history: "replace" }),
  );

  const phases = overview?.phases.map((row) => row.phase) ?? EMPTY_PHASES;
  const defaultPhaseId = overview?.milestonePhaseId ?? null;
  const selectedPhaseId =
    phaseParam !== null && phases.some((phase) => phase.id === phaseParam)
      ? phaseParam
      : defaultPhaseId;

  const initialData: ProjectMilestonesResult | undefined =
    overview && defaultPhaseId !== null && selectedPhaseId === defaultPhaseId
      ? {
          phaseId: defaultPhaseId,
          projectRevision: overview.projectRevision,
          currentMilestone: overview.currentMilestone ?? null,
          milestones: overview.milestones ?? [],
        }
      : undefined;

  const query = useQuery({
    ...projectQueries.phaseMilestones(projectId, selectedPhaseId ?? 0),
    enabled: Boolean(projectId) && selectedPhaseId !== null,
    initialData,
    initialDataUpdatedAt: overviewUpdatedAt,
    // Đang tải giai đoạn mới thì giữ 5 mốc cũ, tránh khung chờ thấp hơn làm Tiến Trình giật.
    placeholderData: keepPreviousData,
  });

  // Đổi giai đoạn liên tiếp: chỉ nhận response đúng giai đoạn đang chọn (hoặc mốc cũ đang giữ tạm).
  const isStale = query.isPlaceholderData;
  const timeline = isStale || query.data?.phaseId === selectedPhaseId ? query.data : undefined;

  const selectPhase = (phaseId: number | null) => {
    void setPhaseParam(phaseId === null || phaseId === defaultPhaseId ? null : phaseId);
  };

  return {
    phases,
    hasPhases: phases.length > 0,
    defaultPhaseId,
    selectedPhaseId,
    selectPhase,
    timeline,
    isStale,
    isLoading: selectedPhaseId !== null && !timeline && !query.error,
    error: query.error,
  };
};
