"use client";

import { useKanbanDrag } from "@/shared/hooks/use-kanban-drag";
import {
  LIFECYCLE_COUNT_KEY,
  PROJECT_LIFECYCLE_LIST,
  type ProjectLifecycleStatus,
} from "../constants/project.constants";
import type {
  MovingProject,
  ProjectKanbanFilters,
  ProjectListItem,
  ProjectStatusCounts,
} from "../types/project.type";
import { ProjectKanbanColumn } from "./ProjectKanbanColumn";

interface ProjectKanbanBoardProps {
  filters: ProjectKanbanFilters;
  counts?: ProjectStatusCounts;
  moves: readonly MovingProject[];
  canUpdate: boolean;
  onOpenDetail: (project: ProjectListItem) => void;
  /** Lưu cột mới; bị lỗi hoặc phải hỏi lý do trước thì thẻ nằm lại cột cũ. */
  onQuickStatusChange: (
    project: ProjectListItem,
    nextStatus: ProjectLifecycleStatus,
  ) => Promise<void>;
}

/**
 * Lưới 5 cột trạng thái. Kéo thả (chuột, giữ thẻ trên màn cảm ứng) chỉ khi có `Project.Update`;
 * nút "Chuyển sang…" trên thẻ dùng được bằng bàn phím. Mỗi cột tự tải và cuộn vô hạn dữ liệu của mình.
 */
export const ProjectKanbanBoard = ({
  filters,
  counts,
  moves,
  canUpdate,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanBoardProps) => {
  const { drag, startPress } = useKanbanDrag<ProjectListItem, ProjectLifecycleStatus>({
    enabled: canUpdate,
    onDrop: (project, to) => void onQuickStatusChange(project, to),
  });

  return (
    <div
      data-kanban-board
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5"
    >
      {PROJECT_LIFECYCLE_LIST.map((status) => (
        <ProjectKanbanColumn
          key={status}
          status={status}
          total={counts?.[LIFECYCLE_COUNT_KEY[status]]}
          filters={filters}
          moves={moves}
          canUpdate={canUpdate}
          drag={drag}
          onStartPress={startPress}
          onOpenDetail={onOpenDetail}
          onQuickStatusChange={(project, nextStatus) =>
            void onQuickStatusChange(project, nextStatus)
          }
        />
      ))}
    </div>
  );
};
