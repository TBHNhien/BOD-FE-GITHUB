import type { ReactNode } from "react";
import { PageHeaderSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

const times = (count: number) => Array.from({ length: count }, (_, idx) => idx);

const FieldShape = ({ className = "h-9" }: { className?: string }) => (
  <div className="space-y-2">
    <Skeleton className="h-3.5 w-28" />
    <Skeleton className={`${className} w-full rounded-lg`} />
  </div>
);

/** Khớp `FormSection`: `p-6`, icon tròn 40px + tiêu đề + mô tả, thân `space-y-4`. */
const FormSectionShape = ({ children }: { children: ReactNode }) => (
  <div className="border-border bg-card min-w-0 rounded-2xl border p-6 shadow-2xs">
    <div className="mb-5 flex items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1 space-y-1">
        <Skeleton className="h-5.5 w-44 max-w-full" />
        <Skeleton className="h-4 w-64 max-w-full" />
      </div>
    </div>
    <div className="min-w-0 space-y-4">{children}</div>
  </div>
);

/** Chi tiết đối tác (chỉ xem): dải thông báo → 4 ô tóm tắt → 2 khối form → Sản phẩm | Dự án tham gia. */
export const PartnerDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải chi tiết đối tác..." className="space-y-4">
    <Skeleton className="h-10.5 w-full rounded-2xl" />

    <div className="border-border bg-card divide-border grid grid-cols-2 gap-4 rounded-2xl border px-5 py-4 shadow-2xs sm:grid-cols-4 sm:gap-0 sm:divide-x">
      {times(4).map((idx) => (
        <div key={idx} className="sm:px-5 sm:first:pl-0 sm:last:pr-0">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="mt-1 h-5 w-24 max-w-full" />
        </div>
      ))}
    </div>

    <div className="space-y-4">
      <FormSectionShape>
        {times(2).map((row) => (
          <div key={row} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldShape />
            <FieldShape />
          </div>
        ))}
      </FormSectionShape>

      <FormSectionShape>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FieldShape />
          <FieldShape />
          <FieldShape />
        </div>
        <FieldShape />
        <FieldShape className="h-24" />
      </FormSectionShape>
    </div>

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {times(2).map((idx) => (
        <div key={idx} className="border-border bg-card rounded-2xl border px-5 py-4 shadow-2xs">
          <Skeleton className="h-6 w-40" />
          <div className="divide-border mt-2 divide-y">
            {times(2).map((row) => (
              <div key={row} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-5 w-40 max-w-full" />
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </SkeletonStatus>
);

/** Fallback cả trang cho route chi tiết: breadcrumb + header (nút Quay lại) + thân — `PageSkeleton` chung chưa có breadcrumb. */
export const PartnerDetailPageSkeleton = () => (
  <div className="min-w-0 space-y-6">
    <Skeleton className="h-4 w-72 max-w-full" />
    <PageHeaderSkeleton actions={1} />
    <div className="min-w-0">
      <PartnerDetailSkeleton />
    </div>
  </div>
);
