import {
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";

/** Khớp `KpiTile`: icon + nhãn ở hàng trên, số lớn bên dưới. */
const KpiTiles = ({ count }: { count: number }) =>
  Array.from({ length: count }).map((_, idx) => (
    <div
      key={idx}
      className="bg-card border-border flex flex-col items-start rounded-2xl border px-4 py-3.5 shadow-2xs"
    >
      <div className="flex w-full items-start gap-2">
        <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
        <Skeleton className="h-4 w-32 max-w-full" />
      </div>
      <Skeleton className="mt-2 h-7 w-36 max-w-full" />
    </div>
  ));

/** Khớp `DataEntryNumericField`: nhãn cao `min-h-5` + ô nhập `h-9`. */
const Fields = ({ count }: { count: number }) =>
  Array.from({ length: count }).map((_, idx) => (
    <div key={idx} className="space-y-1.5">
      <Skeleton className="h-5 w-32 max-w-full" />
      <Skeleton className="h-9 w-full rounded-lg" />
    </div>
  ));

/** Thẻ nhập liệu: `SectionCard` + lưới ô nhập theo container query giống thẻ thật. */
const FieldCard = ({ count, gridClassName }: { count: number; gridClassName: string }) => (
  <SectionCardSkeleton headerRight>
    <div className="@container">
      <div className={cn("grid grid-cols-1 gap-4", gridClassName)}>
        <Fields count={count} />
      </div>
    </div>
  </SectionCardSkeleton>
);

const TWO_COL = "@min-[28rem]:grid-cols-2";
const FOUR_COL = "@min-[36rem]:grid-cols-2 @min-[62rem]:grid-cols-4";

const FinanceBody = () => (
  <div className="space-y-5">
    <KpiTiles count={1} />
    <SectionCardSkeleton headerRight>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Fields count={2} />
        </div>
        <div className="space-y-1.5">
          <Skeleton className="h-5 w-32 max-w-full" />
          <Skeleton className="h-16 w-full rounded-lg" />
        </div>
      </div>
    </SectionCardSkeleton>
  </div>
);

/** Tab Tài chính: 1 ô KPI tổng doanh thu + thẻ Doanh Thu Đào Tạo & Khác (2 ô nhập + ghi chú). */
export const FinanceTabSkeleton = () => (
  <SkeletonStatus label="labels.dataEntry.loadingFinancialFigures">
    <FinanceBody />
  </SkeletonStatus>
);

/** Tab Kế toán: dải 5 KPI + 2 thẻ Bảng cân đối / Quỹ tiền + thẻ PnL Tính Thuế. */
export const AccountingTabSkeleton = () => (
  <SkeletonStatus label="labels.dataEntry.loadingAccountingFigures" className="space-y-5">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <KpiTiles count={5} />
    </div>
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <FieldCard count={6} gridClassName={TWO_COL} />
      <FieldCard count={3} gridClassName={TWO_COL} />
    </div>
    <SectionCardSkeleton headerRight>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Fields count={1} />
      </div>
    </SectionCardSkeleton>
  </SkeletonStatus>
);

/** Tab Nhân sự: 2 thẻ quân số & biến động / thâm niên + thẻ theo phòng ban + thẻ chi phí. */
export const HrTabSkeleton = () => (
  <SkeletonStatus label="labels.dataEntry.loadingHrFigures" className="space-y-5">
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <FieldCard count={5} gridClassName={TWO_COL} />
      <FieldCard count={4} gridClassName={TWO_COL} />
    </div>
    <FieldCard
      count={8}
      gridClassName="@min-[28rem]:grid-cols-2 @min-[48rem]:grid-cols-3 @min-[68rem]:grid-cols-4"
    />
    <FieldCard count={4} gridClassName={FOUR_COL} />
  </SkeletonStatus>
);

interface SaasFinanceSkeletonProps {
  canCreate: boolean;
  canDelete: boolean;
}

/** Khớp bố cục các kỳ và lần thực thu trong Tài Chính MebiOS. */
export const SaasFinanceMonthSkeleton = ({ canCreate, canDelete }: SaasFinanceSkeletonProps) => (
  <SkeletonStatus
    label="labels.dataEntry.loadingReceivableAndCollectionPeriods"
    className="space-y-6"
  >
    {[0, 1].map((group) => (
      <div key={group}>
        <Skeleton className="h-5 w-56 max-w-full" />
        <div className="divide-border mt-4 divide-y">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className={
                group === 0
                  ? "@container space-y-3 py-4"
                  : "flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between"
              }
            >
              <div className="min-w-0 space-y-1">
                <Skeleton className="h-5 w-48 max-w-full" />
                <Skeleton className="h-4 w-64 max-w-full" />
                {group === 1 && <Skeleton className="h-4 w-32" />}
              </div>
              {group === 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-2 @min-[28rem]:grid-cols-4">
                    {[0, 1, 2, 3].map((metric) => (
                      <Skeleton key={metric} className="h-9 w-full" />
                    ))}
                  </div>
                  {(canCreate || canDelete) && (
                    <div className="flex flex-wrap items-center gap-2">
                      {canCreate && <Skeleton className="h-8 w-40 rounded-full" />}
                      {canDelete && <Skeleton className="h-8 w-32 rounded-full" />}
                    </div>
                  )}
                </>
              ) : (
                <Skeleton className="h-4 w-32" />
              )}
            </div>
          ))}
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

export const SaasFinanceSectionSkeleton = (props: SaasFinanceSkeletonProps) => (
  <SectionCardSkeleton headerRight={props.canCreate}>
    <SaasFinanceMonthSkeleton {...props} />
  </SectionCardSkeleton>
);

/** Danh sách dòng trong thẻ ở tab SaaS: tên + nhãn, dòng phụ, số tiền + menu. */
export const EntryRowListSkeleton = () => (
  <SkeletonStatus
    label="labels.dataEntry.loadingList"
    className="border-border divide-border divide-y border-t"
  >
    {Array.from({ length: 4 }).map((_, idx) => (
      <div
        key={idx}
        className="flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton className="h-4 w-48 max-w-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
          <Skeleton className="h-3 w-64 max-w-full" />
        </div>
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="size-8 rounded-full" />
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

/** Danh sách thuê bao và thanh phân trang dưới các dòng. */
export const SaasSubscriptionListSkeleton = () => (
  <div className="space-y-3">
    <EntryRowListSkeleton />
    <div className="border-border bg-card flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <Skeleton className="h-4 w-40" />
      <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end">
        <Skeleton className="h-8 w-28 shrink-0" />
        <div className="flex shrink-0 items-center gap-2 sm:gap-1.5">
          <Skeleton className="size-8 rounded-full sm:w-20" />
          <Skeleton className="h-8 w-12 rounded-full" />
          <Skeleton className="size-8 rounded-full sm:w-20" />
        </div>
      </div>
    </div>
  </div>
);

/** Lưới Tổng doanh thu / chi phí (`RevenueCostTotalsCard`): hàng tiêu đề + 2 dòng. */
export const TotalsGridSkeleton = () => (
  <SkeletonStatus
    label="labels.dataEntry.loadingTotalRevenue"
    className="border-border overflow-hidden rounded-xl border"
  >
    <div className="bg-muted h-8" />
    {Array.from({ length: 2 }).map((_, idx) => (
      <div key={idx} className="border-border flex h-9 items-center gap-4 border-t px-3">
        <Skeleton className="h-3 w-32 shrink-0" />
        <Skeleton className="h-3 min-w-0 flex-1" />
      </div>
    ))}
  </SkeletonStatus>
);

/**
 * Fallback cấp route (tab mặc định "Tài chính"): tiêu đề + cụm chọn tháng/lưu + tab nhóm Nhập số liệu
 * + tiêu đề màn + dải 12 tháng + 4 tab nhập liệu + thân tab.
 */
export const DataEntryPageSkeleton = () => (
  <PageSkeleton actions={4}>
    <SkeletonStatus label="labels.dataEntry.loadingDataEntryScreen" className="space-y-5">
      <TabsSkeleton tabs={4} />
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <Skeleton className="size-4 shrink-0 rounded-sm" />
          <Skeleton className="h-5 w-36" />
        </div>

        <div className="bg-card border-border min-w-0 space-y-2.5 rounded-2xl border px-4 py-3 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
            <Skeleton className="h-4 w-56 max-w-full" />
            <Skeleton className="h-4 w-48 max-w-full" />
          </div>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 xl:grid-cols-12">
            {Array.from({ length: 12 }).map((_, idx) => (
              <Skeleton key={idx} className="h-8 w-full rounded-full" />
            ))}
          </div>
        </div>

        <TabsSkeleton tabs={4} />
        <FinanceBody />
      </div>
    </SkeletonStatus>
  </PageSkeleton>
);
