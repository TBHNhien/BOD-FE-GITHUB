import { Skeleton, SkeletonStatus } from "@/shared/components";
import {
  CrmCardHeadingSkeleton,
  CrmKpiCardsSkeleton,
  CrmPaginationSkeleton,
  CrmToolbarSkeleton,
  times,
} from "./CrmSkeletonParts";

const CARDS_PER_COLUMN = [3, 2, 2, 1] as const;

const KanbanShape = () => (
  <div className="space-y-6">
    <CrmKpiCardsSkeleton count={3} className="grid grid-cols-1 gap-4 sm:grid-cols-3" />

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
      {CARDS_PER_COLUMN.map((cards, colIdx) => (
        <div
          key={colIdx}
          className="border-border bg-muted/30 flex min-h-72 flex-col rounded-2xl border p-3.5 pb-0.5"
        >
          <div className="mb-3 space-y-1 px-1">
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-4 w-12" />
            </div>
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-4 w-28" />
          </div>

          {times(cards).map((cardIdx) => (
            <div
              key={cardIdx}
              className="border-border bg-card @container mb-3 flex flex-col gap-3 rounded-xl border p-3.5 shadow-2xs"
            >
              <CrmCardHeadingSkeleton />
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-4 w-20" />
              </div>
              <div className="border-border/70 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3">
                <div className="flex items-center gap-2">
                  <Skeleton className="size-7 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

/** Chế độ Kanban: 3 KPI + 4 cột giai đoạn (nền mờ, chấm màu theo giai đoạn), mỗi cột có tổng giá trị và các thẻ cơ hội. */
export const CrmPipelineKanbanSkeleton = () => (
  <SkeletonStatus label="labels.crm.loadingOpportunityBoard">
    <KanbanShape />
  </SkeletonStatus>
);

/** Chế độ danh sách: lưới thẻ cơ hội 2 cột + phân trang. */
export const CrmOpportunityCardsSkeleton = ({ readOnly = false }: { readOnly?: boolean }) => (
  <SkeletonStatus label="labels.crm.loadingOpportunityList" className="space-y-5">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {times(6).map((idx) => (
        <div
          key={idx}
          className="border-border bg-card border-t-brand/50 @container flex flex-col gap-3.5 rounded-2xl border border-t-2 p-5 shadow-2xs"
        >
          <div className="flex flex-col gap-2 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between @min-[28rem]:gap-3">
            <CrmCardHeadingSkeleton />
            <div className="flex shrink-0 flex-col gap-0.5 @min-[28rem]:items-end">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-6 w-24" />
            </div>
          </div>
          <div className="flex min-h-6 items-center justify-between gap-4">
            <Skeleton className="h-5.5 w-28 rounded-full" />
            <Skeleton className="h-4 w-44" />
          </div>
          <div className="border-border/70 mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3">
            <div className="flex items-center gap-2">
              <Skeleton className="size-7 rounded-full" />
              <Skeleton className="h-4 w-28" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-5.5 w-18 rounded-full" />
              <Skeleton className="h-4 w-16" />
              {!readOnly && <Skeleton className="h-8 w-16 rounded-full" />}
            </div>
          </div>
        </div>
      ))}
    </div>
    <CrmPaginationSkeleton />
  </SkeletonStatus>
);

/** Cả thân màn Cơ hội ở chế độ mặc định (Kanban): thanh lọc có nút đổi chế độ → KPI → bảng Kanban. */
export const CrmPipelineSkeleton = () => (
  <SkeletonStatus label="labels.crm.loadingOpportunityBoard" className="space-y-6">
    <CrmToolbarSkeleton viewToggle />
    <KanbanShape />
  </SkeletonStatus>
);

export const CrmOpportunityListSkeleton = () => (
  <div className="space-y-6">
    <CrmToolbarSkeleton />
    <CrmOpportunityCardsSkeleton readOnly />
  </div>
);
