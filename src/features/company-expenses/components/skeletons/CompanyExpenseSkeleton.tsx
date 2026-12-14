import {
  ChartSkeleton,
  DonutRingSkeleton,
  LegendSkeleton,
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

/** Khung bảng kiểu Excel (hàng tiêu đề nền `muted` + các dòng thấp) của lưới theo năm. */
const GridTable = ({ rows }: { rows: number }) => (
  <div className="border-border overflow-hidden rounded-xl border">
    <div className="bg-muted h-8" />
    {Array.from({ length: rows }).map((_, idx) => (
      <div key={idx} className="border-border flex h-9 items-center gap-4 border-t px-3">
        <Skeleton className="h-3 w-32 shrink-0" />
        <Skeleton className="h-3 min-w-0 flex-1" />
      </div>
    ))}
  </div>
);

const SummaryBody = () => (
  <div className="flex flex-col items-center gap-4">
    <DonutRingSkeleton />
    <LegendSkeleton rows={5} />
  </div>
);

const YearGridCard = () => (
  <SectionCardSkeleton>
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <Skeleton className="h-8 w-24 rounded-full" />
        <Skeleton className="h-8 w-28 rounded-full" />
      </div>
      <GridTable rows={6} />
    </div>
  </SectionCardSkeleton>
);

/** Thân thẻ "Cơ cấu chi phí" khi tổng hợp đang tải: vòng donut + chú giải xếp dọc. */
export const ExpenseSummarySkeleton = () => (
  <SkeletonStatus label="Đang tải cơ cấu chi phí...">
    <SummaryBody />
  </SkeletonStatus>
);

/** Thân thẻ "Chi phí theo tháng" khi tổng hợp đang tải. */
export const ExpenseMonthlySkeleton = () => (
  <SkeletonStatus label="Đang tải chi phí theo tháng...">
    <ChartSkeleton bars={12} />
  </SkeletonStatus>
);

/** Khớp `ExpenseYearGrid`: `SectionCard` + hàng nút Hoàn tác/Lưu + lưới nhóm × 12 tháng. */
export const ExpenseYearGridSkeleton = () => (
  <SkeletonStatus label="Đang tải lưới chi phí theo năm...">
    <YearGridCard />
  </SkeletonStatus>
);

/** Khớp lưới `ExpenseCategoryCardList` ở tab "Danh mục". */
export const ExpenseCategoryGridSkeleton = () => (
  <SkeletonStatus
    label="Đang tải danh mục chi phí..."
    className="grid grid-cols-1 gap-4 lg:grid-cols-2"
  >
    {Array.from({ length: 4 }).map((_, idx) => (
      <div
        key={idx}
        className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="size-2.5 shrink-0 rounded-xs" />
              <Skeleton className="h-5 w-40 max-w-full" />
            </div>
            <Skeleton className="h-3 w-24" />
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="size-8 rounded-full" />
          </div>
        </div>
        <div className="border-border border-t pt-3">
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

/**
 * Fallback cấp route (tab mặc định "Chi phí"): tiêu đề + nút Lưu + tab nhóm Danh mục + tab Chi phí/Danh mục
 * + 2 thẻ tổng hợp + hàng lọc năm/nhóm + lưới Tổng doanh thu + lưới chi phí theo năm.
 */
export const CompanyExpensePageSkeleton = () => (
  <PageSkeleton actions={1}>
    <SkeletonStatus label="Đang tải chi phí doanh nghiệp..." className="space-y-5">
      <TabsSkeleton tabs={5} />
      <TabsSkeleton tabs={2} />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SectionCardSkeleton>
          <SummaryBody />
        </SectionCardSkeleton>
        <SectionCardSkeleton>
          <ChartSkeleton bars={12} />
        </SectionCardSkeleton>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-9 w-40 rounded-full" />
        <Skeleton className="h-9 w-52 rounded-full" />
        <Skeleton className="h-9 w-36 rounded-full" />
      </div>

      <SectionCardSkeleton headerRight>
        <GridTable rows={2} />
      </SectionCardSkeleton>

      <YearGridCard />
    </SkeletonStatus>
  </PageSkeleton>
);
