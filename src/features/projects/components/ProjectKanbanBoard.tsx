"use client";

import { useState } from "react";
import {
  LIFECYCLE_COUNT_KEY,
  PROJECT_LIFECYCLE_LIST,
  type ProjectLifecycleStatus,
} from "../constants/project.constants";
import type {
  PendingProjectMove,
  ProjectKanbanFilters,
  ProjectListItem,
  ProjectStatusCounts,
} from "../types/project.type";
import { ProjectKanbanColumn } from "./ProjectKanbanColumn";

interface ProjectKanbanBoardProps {
  filters: ProjectKanbanFilters;
  counts?: ProjectStatusCounts;
  pendingMoves: Record<number, PendingProjectMove>;
  canUpdate: boolean;
  onOpenDetail: (project: ProjectListItem) => void;
  onQuickStatusChange: (project: ProjectListItem, nextStatus: ProjectLifecycleStatus) => void;
}

/**
 * Lưới 5 cột trạng thái. Kéo thả HTML5 chỉ khi có `Project.Update`; nút "Chuyển sang…" trên thẻ
 * vẫn dùng được bằng bàn phím và màn cảm ứng. Mỗi cột tự tải và cuộn vô hạn dữ liệu của mình.
 */
export const ProjectKanbanBoard = ({
  filters,
  counts,
  pendingMoves,
  canUpdate,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanBoardProps) => {
  const [dragged, setDragged] = useState<ProjectListItem | null>(null);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
      {PROJECT_LIFECYCLE_LIST.map((status) => (
        <ProjectKanbanColumn
          key={status}
          status={status}
          total={counts?.[LIFECYCLE_COUNT_KEY[status]]}
          filters={filters}
          pendingMoves={pendingMoves}
          canUpdate={canUpdate}
          dragged={dragged}
          onDragStart={setDragged}
          onDragEnd={() => setDragged(null)}
          onDropProject={(project, nextStatus) => {
            setDragged(null);
            onQuickStatusChange(project, nextStatus);
          }}
          onOpenDetail={onOpenDetail}
          onQuickStatusChange={onQuickStatusChange}
        />
      ))}
    </div>
  );
};
