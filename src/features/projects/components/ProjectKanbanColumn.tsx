"use client";

import { useLayoutEffect, useMemo, useRef, type CSSProperties, type PointerEvent } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import {
  AppButton,
  KANBAN_CARD_GAP,
  KanbanSlot,
  LoadMoreButton,
  Skeleton,
} from "@/shared/components";
import { useInfiniteScroll } from "@/shared/hooks/use-infinite-scroll";
import type { KanbanDrag } from "@/shared/hooks/use-kanban-drag";
import { cn } from "@/shared/utils/cn";
import { LIFECYCLE_COLOR } from "../configs/project.columns";
import type { ProjectLifecycleStatus } from "../constants/project.constants";
import { flattenPages, projectQueries } from "../queries/project.queries";
import type { MovingProject, ProjectKanbanFilters, ProjectListItem } from "../types/project.type";
import { ProjectKanbanCard } from "./ProjectKanbanCard";

interface ProjectKanbanColumnProps {
  status: ProjectLifecycleStatus;
  /** Tổng số dự án của cột, đúng như BE trả về. */
  total: number | undefined;
  filters: ProjectKanbanFilters;
  /** Các thẻ đang chờ BE, mới nhất đứng đầu: nằm sẵn ở cột đích. */
  moves: readonly MovingProject[];
  canUpdate: boolean;
  drag: KanbanDrag<ProjectListItem, ProjectLifecycleStatus> | null;
  onStartPress: (
    event: PointerEvent<HTMLElement>,
    project: ProjectListItem,
    status: ProjectLifecycleStatus,
  ) => void;
  onOpenDetail: (project: ProjectListItem) => void;
  onQuickStatusChange: (project: ProjectListItem, nextStatus: ProjectLifecycleStatus) => void;
}

/** Một cột Kanban: tự tải từng trang bằng `useInfiniteQuery`, cuộn gần đáy thì tải trang kế tiếp. */
export const ProjectKanbanColumn = ({
  status,
  total,
  filters,
  moves,
  canUpdate,
  drag,
  onStartPress,
  onOpenDetail,
  onQuickStatusChange,
}: ProjectKanbanColumnProps) => {
  const tStatus = useTranslations("projects.status");
  const tCommon = useTranslations("common");
  const scrollRef = useRef<HTMLDivElement>(null);

  const query = useInfiniteQuery(projectQueries.kanbanColumn(status, filters));
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = query;
  const fetched = useMemo(() => flattenPages(query.data?.pages), [query.data]);

  // Thẻ đang chờ BE chỉ hiện ở cột đích, trên đầu danh sách (BE xếp dự án vừa đổi lên trước) nên lưu xong không nhảy chỗ.
  const landed = moves.filter((move) => move.to === status);
  const visible = [
    ...landed.map((move) => move.project),
    ...fetched.filter((item) => !moves.some((move) => move.project.id === item.id)),
  ];

  // Cuộn lên đầu trước khi vẽ để thấy ngay thẻ vừa tới, kể cả khi cột đang cuộn dở.
  const latestLandedId = landed[0]?.project.id;
  useLayoutEffect(() => {
    if (latestLandedId !== undefined) scrollRef.current?.scrollTo({ top: 0 });
  }, [latestLandedId]);

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
  };
  const sentinelRef = useInfiniteScroll({
    rootRef: scrollRef,
    enabled: hasNextPage && !isFetchNextPageError,
    onLoadMore: loadMore,
  });

  const isDropTarget = Boolean(drag && drag.from !== status);
  const isHovered = isDropTarget && drag?.over === status;
  const slotHeight = (open: boolean) => (open && drag ? drag.height + KANBAN_CARD_GAP : 0);
  const isHome = drag?.over === null || drag?.over === status;

  return (
    <div
      data-kanban-column={status}
      style={{ "--tone": LIFECYCLE_COLOR[status] } as CSSProperties}
      className={cn(
        "glass-board flex flex-col rounded-2xl border border-[color-mix(in_srgb,var(--tone)_45%,var(--card))] p-3.5 pb-0.5 transition-colors",
        isDropTarget && "border-dashed",
        isHovered && "border-[var(--tone)]",
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <h2 className="text-foreground flex min-w-0 items-center gap-2 text-sm font-bold tracking-tight">
          <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-[var(--tone)]" />
          {tStatus(status)}
        </h2>
        <span className="bg-card text-muted-foreground rounded-full px-2 py-0.5 text-xs font-bold tabular-nums">
          {total ?? visible.length}
        </span>
      </div>

      {/* Chỗ thả nằm ngoài vùng cuộn nên cột đang cuộn dở vẫn thấy nơi thẻ sẽ vào. */}
      <div className="md:pr-1">
        {isDropTarget && (
          <KanbanSlot column={status} height={slotHeight(isHovered)}>
            <div
              style={{ height: drag?.height }}
              className="mb-3 shrink-0 rounded-xl border border-dashed border-[var(--tone)]"
            />
          </KanbanSlot>
        )}
      </div>

      <div
        ref={scrollRef}
        className="max-h-[calc(100dvh-18rem)] min-h-16 overflow-y-auto overscroll-contain md:pr-1"
      >
        {query.isLoading && (
          <>
            <Skeleton className="mb-3 h-44 rounded-xl" />
            <Skeleton className="mb-3 h-44 rounded-xl" />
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

        {visible.map((project, index) => (
          <KanbanSlot
            key={project.id}
            height={drag?.item.id === project.id ? slotHeight(isHome) : undefined}
          >
            <ProjectKanbanCard
              project={project}
              canUpdate={canUpdate}
              isDragging={drag?.item.id === project.id}
              moveTarget={index < landed.length ? status : null}
              onStartPress={
                index < landed.length ? undefined : (event) => onStartPress(event, project, status)
              }
              onOpenDetail={onOpenDetail}
              onQuickStatusChange={onQuickStatusChange}
            />
          </KanbanSlot>
        ))}

        {isFetchingNextPage && <Skeleton className="mb-3 h-44 rounded-xl" />}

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
