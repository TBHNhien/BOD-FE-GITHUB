"use client";

import { useMemo, useRef, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, LoadMoreButton, Skeleton, StatusBadge } from "@/shared/components";
import { useInfiniteScroll } from "@/shared/hooks/use-infinite-scroll";
import { cn } from "@/shared/utils/cn";
import { LIFECYCLE_TONE } from "../configs/project.columns";
import type { ProjectLifecycleStatus } from "../constants/project.constants";
import { flattenPages, projectQueries } from "../queries/project.queries";
import type { MovingProject, ProjectKanbanFilters, ProjectListItem } from "../types/project.type";
import { ProjectKanbanCard } from "./ProjectKanbanCard";

interface ProjectKanbanColumnProps {
  status: ProjectLifecycleStatus;
  /** Tổng số dự án của cột, đúng như BE trả về. */
  total: number | undefined;
  filters: ProjectKanbanFilters;
  moving: MovingProject | null;
  canUpdate: boolean;
  dragged: ProjectListItem | null;
  onDragStart: (project: ProjectListItem) => void;
  onDragEnd: () => void;
  onDropProject: (project: ProjectListItem, status: ProjectLifecycleStatus) => void;
  onOpenDetail: (project: ProjectListItem) => void;
  onQuickStatusChange: (project: ProjectListItem, nextStatus: ProjectLifecycleStatus) => void;
}

/** Một cột Kanban: tự tải từng trang bằng `useInfiniteQuery`, cuộn gần đáy thì tải trang kế tiếp. */
export const ProjectKanbanColumn = ({
  status,
  total,
  filters,
  moving,
  canUpdate,
  dragged,
  onDragStart,
  onDragEnd,
  onDropProject,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanColumnProps) => {
  const tProjects = useTranslations("projects");
  const tStatus = useTranslations("projects.status");
  const tCommon = useTranslations("common");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isOver, setIsOver] = useState(false);

  const query = useInfiniteQuery(projectQueries.kanbanColumn(status, filters));
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = query;
  const fetched = useMemo(() => flattenPages(query.data?.pages), [query.data]);

  // Thẻ đang chờ BE vẫn nằm yên ở cột CŨ (phủ lớp "Đang chuyển…") cho tới khi mọi dữ liệu thật đã tải lại
  // xong; các cột khác chưa hiện nó. Nhờ vậy thẻ không chớp, không xuất hiện ở hai cột, và chỉ chuyển cột
  // bằng dữ liệu BE. Cột đích hiện ô giữ chỗ để người dùng biết thẻ sắp về đâu.
  const movingProject = moving?.project;
  const visible = useMemo(() => {
    if (!movingProject) return fetched;
    const isOrigin = movingProject.status === status;
    const loaded = fetched.some((item) => item.id === movingProject.id);
    const rest = isOrigin ? fetched : fetched.filter((item) => item.id !== movingProject.id);
    return isOrigin && !loaded ? [movingProject, ...rest] : rest;
  }, [fetched, movingProject, status]);
  const isMoveTarget = moving?.to === status;

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
  };
  const sentinelRef = useInfiniteScroll({
    rootRef: scrollRef,
    enabled: hasNextPage && !isFetchNextPageError,
    onLoadMore: loadMore,
  });

  const isDropTarget = Boolean(canUpdate && dragged && dragged.status !== status);
  const isHovered = isDropTarget && isOver;

  return (
    <div
      onDragOver={(event) => {
        if (!isDropTarget) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        if (!isOver) setIsOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsOver(false);
      }}
      onDrop={(event) => {
        setIsOver(false);
        if (!isDropTarget || !dragged) return;
        event.preventDefault();
        onDropProject(dragged, status);
      }}
      className={cn(
        "border-border bg-muted/30 flex flex-col rounded-2xl border p-3.5 transition-colors",
        isDropTarget && "border-primary/40 border-dashed",
        isHovered && "border-primary bg-accent/60",
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <StatusBadge tone={LIFECYCLE_TONE[status]}>{tStatus(status)}</StatusBadge>
        <span className="bg-card text-muted-foreground rounded-full px-2 py-0.5 text-xs font-bold tabular-nums">
          {total ?? visible.length}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="max-h-[calc(100dvh-18rem)] min-h-16 space-y-3 overflow-y-auto overscroll-contain md:pr-1"
      >
        {query.isLoading && (
          <>
            <Skeleton className="h-44 rounded-xl" />
            <Skeleton className="h-44 rounded-xl" />
          </>
        )}

        {query.isError && !query.isLoading && visible.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-4">
            <p className="text-destructive text-xs font-medium">{tCommon("loadMoreError")}</p>
            <AppButton
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void query.refetch()}
            >
              {tCommon("retry")}
            </AppButton>
          </div>
        )}

        {isMoveTarget && movingProject && (
          <div
            role="status"
            className="border-primary/50 bg-accent/40 text-foreground flex items-center gap-2 rounded-xl border border-dashed p-3.5 text-xs font-semibold"
          >
            <Loader2 className="text-primary size-4 shrink-0 animate-spin" />
            {tProjects("statusIncoming", { name: movingProject.name })}
          </div>
        )}

        {visible.map((project) => (
          <ProjectKanbanCard
            key={project.id}
            project={project}
            canUpdate={canUpdate}
            isDragging={dragged?.id === project.id}
            moveTarget={movingProject?.id === project.id ? (moving?.to ?? null) : null}
            isLocked={Boolean(moving) && movingProject?.id !== project.id}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onOpenDetail={onOpenDetail}
            onQuickStatusChange={onQuickStatusChange}
          />
        ))}

        {isFetchingNextPage && <Skeleton className="h-44 rounded-xl" />}

        {/* key theo số dòng đã tải: mốc mới được quan sát lại sau mỗi lần tải thêm. */}
        {hasNextPage && !isFetchNextPageError && (
          <div key={fetched.length} ref={sentinelRef} aria-hidden className="h-px" />
        )}

        <LoadMoreButton
          hasMore={false}
          isLoading={isFetchingNextPage}
          isError={isFetchNextPageError}
          onLoadMore={loadMore}
        />
      </div>
    </div>
  );
};
