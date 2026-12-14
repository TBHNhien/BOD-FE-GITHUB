import {
  FilterToolbarSkeleton,
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";

const UNIT_GRID_CLASS = "grid grid-cols-1 gap-4 lg:grid-cols-2";

const UnitCards = () =>
  Array.from({ length: 4 }).map((_, idx) => (
    <div
      key={idx}
      className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <Skeleton className="h-5 w-40 max-w-full" />
          <Skeleton className="h-3 w-24" />
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="size-8 rounded-full" />
        </div>
      </div>
      <div className="border-border space-y-2 border-t pt-3">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-40" />
      </div>
    </div>
  ));

/** Khớp lưới `OrgUnitCardList` — dùng khi chỉ danh sách đơn vị tải lại (đổi từ khoá tìm). */
export const OrgUnitGridSkeleton = () => (
  <SkeletonStatus label="Đang tải danh sách đơn vị..." className={UNIT_GRID_CLASS}>
    <UnitCards />
  </SkeletonStatus>
);

/** Khớp thân màn Sơ đồ tổ chức: thẻ cây (`OrgChartTreeCard`) + thẻ danh sách đơn vị. */
export const OrgChartSkeleton = () => (
  <SkeletonStatus label="Đang tải sơ đồ tổ chức..." className="space-y-5">
    <SectionCardSkeleton headerRight>
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="h-9 w-44 rounded-xl" />
        <Skeleton className="h-9 w-56 max-w-full rounded-xl" />
        {/* Cây thật tự thu nhỏ vừa khung, nên các ô co lại thay vì tràn ngang trên mobile. */}
        <div className="flex w-full justify-center gap-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton key={idx} className="h-28 w-48 min-w-0 rounded-xl" />
          ))}
        </div>
      </div>
    </SectionCardSkeleton>

    <SectionCardSkeleton headerRight>
      <div className="space-y-4">
        <FilterToolbarSkeleton filters={0} />
        <div className={UNIT_GRID_CLASS}>
          <UnitCards />
        </div>
      </div>
    </SectionCardSkeleton>
  </SkeletonStatus>
);

/** Fallback cấp route: nhóm Tổ chức chỉ có một màn nên không có hàng tab. */
export const OrgChartPageSkeleton = () => (
  <PageSkeleton actions={1}>
    <OrgChartSkeleton />
  </PageSkeleton>
);
