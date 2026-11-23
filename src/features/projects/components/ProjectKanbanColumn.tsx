"use client";

import { useMemo, useRef, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { AppButton, LoadMoreButton, Skeleton, StatusBadge } from "@/shared/components";
import { useInfiniteScroll } from "@/shared/hooks/use-infinite-scroll";
import { cn } from "@/shared/utils/cn";
import { LIFECYCLE_TONE } from "../configs/project.columns";
import type { ProjectLifecycleStatus } from "../constants/project.constants";
import { flattenPages, projectQueries } from "../queries/project.queries";
import type {
  PendingProjectMove,
  ProjectKanbanFilters,
  ProjectListItem,
} from "../types/project.type";
import { ProjectKanbanCard } from "./ProjectKanbanCard";

interface ProjectKanbanColumnProps {
  status: ProjectLifecycleStatus;
  /** Tổng số dự án của cột theo BE (đã chỉnh theo thẻ đang di chuyển). */
  total: number | undefined;
  filters: ProjectKanbanFilters;
  pendingMoves: Record<number, PendingProjectMove>;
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
  pendingMoves,
  canUpdate,
  dragged,
  onDragStart,
  onDragEnd,
  onDropProject,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanColumnProps) => {
  const tStatus = useTranslations("projects.status");
  const tCommon = useTranslations("common");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isOver, setIsOver] = useState(false);

  const query = useInfiniteQuery(projectQueries.kanbanColumn(status, filters));
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = query;
  const fetched = useMemo(() => flattenPages(query.data?.pages), [query.data]);

  // Thẻ đang di chuyển ẩn khỏi vị trí cũ và hiện ở đầu cột mới, bất kể dữ liệu thật đã tải lại hay chưa.
  const visible = useMemo(() => {
    const arrivals = Object.values(pendingMoves)
      .filter((move) => move.project.status === status)
      .map((move) => move.project)
      .reverse();
    return [...arrivals, ...fetched.filter((item) => !(item.id in pendingMoves))];
  }, [fetched, pendingMoves, status]);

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

        {visible.map((project) => (
          <ProjectKanbanCard
            key={project.id}
            project={project}
            canUpdate={canUpdate}
            isDragging={dragged?.id === project.id}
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
