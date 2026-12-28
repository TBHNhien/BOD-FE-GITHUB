import { Skeleton, SkeletonStatus } from "@/shared/components";
import {
  CrmCardHeadingSkeleton,
  CrmKpiCardsSkeleton,
  CrmPaginationSkeleton,
  CrmToolbarSkeleton,
  times,
} from "./CrmSkeletonParts";

export const CRM_LEAD_KPI_GRID = "grid grid-cols-1 gap-4 md:grid-cols-3";

const LeadCardsShape = () => (
  <div className="space-y-5">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {times(6).map((idx) => (
        <div
          key={idx}
          className="border-border bg-card border-t-brand/50 @container flex flex-col gap-3.5 rounded-2xl border border-t-2 p-5 shadow-2xs"
        >
          <div className="flex flex-col gap-2 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between @min-[28rem]:gap-3">
            <CrmCardHeadingSkeleton />
            <div className="flex shrink-0 items-center gap-1.5">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Skeleton className="h-5.5 w-16 rounded-full" />
            <Skeleton className="h-5.5 w-18 rounded-full" />
          </div>
          <div className="bg-muted/60 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 rounded-xl px-3.5 py-2.5">
            <Skeleton className="h-5 w-48 max-w-full" />
            <Skeleton className="h-8 w-18 rounded-full max-sm:h-11" />
          </div>
          <div className="border-border/70 mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3">
            <div className="flex items-center gap-2">
              <Skeleton className="size-7 rounded-full" />
              <Skeleton className="h-4 w-28" />
            </div>
            <Skeleton className="h-4 w-36" />
          </div>
        </div>
      ))}
    </div>
    <CrmPaginationSkeleton />
  </div>
);

/** Hàng 3 KPI tiềm năng (hiện khi truy vấn phễu tổng còn chạy). */
export const CrmLeadKpiSkeleton = () => (
  <CrmKpiCardsSkeleton count={3} className={CRM_LEAD_KPI_GRID} />
);

/** Lưới thẻ tiềm năng + phân trang — thay vùng danh sách khi truy vấn danh sách còn chạy. */
export const CrmLeadCardsSkeleton = () => (
  <SkeletonStatus label="Đang tải danh sách tiềm năng...">
    <LeadCardsShape />
  </SkeletonStatus>
);

/** Cả thân màn Tiềm năng: (tuỳ chọn 3 KPI ở màn quản lý) → thanh lọc → lưới thẻ 2 cột → phân trang. */
export const CrmLeadListSkeleton = ({ showKpi = true }: { showKpi?: boolean }) => (
  <SkeletonStatus label="Đang tải danh sách tiềm năng..." className="space-y-6">
    {showKpi && <CrmLeadKpiSkeleton />}
    <CrmToolbarSkeleton />
    <LeadCardsShape />
  </SkeletonStatus>
);
