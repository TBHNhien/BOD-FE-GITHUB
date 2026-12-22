import { ProductDocumentsSkeleton } from "./ProductDocumentsSkeleton";
import type { ReactNode } from "react";
import { PageSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

const FormSectionSkeleton = ({ children }: { children: ReactNode }) => (
  <div className="border-border bg-card min-w-0 rounded-2xl border p-6 shadow-2xs">
    <div className="mb-5 flex items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="min-w-0 space-y-1.5">
        <Skeleton className="h-5 w-44" />
        <Skeleton className="h-3 w-64 max-w-full" />
      </div>
    </div>
    <div className="min-w-0 space-y-4">{children}</div>
  </div>
);

const FieldSkeleton = ({ tall = false }: { tall?: boolean }) => (
  <div className="space-y-2">
    <Skeleton className="h-3.5 w-28" />
    <Skeleton className={tall ? "h-24 w-full rounded-lg" : "h-9 w-full rounded-lg"} />
  </div>
);

/**
 * Khớp `ProductFormFields`: bản tạo có ô chi phí ban đầu, bản chi tiết có dải tóm tắt. `summary` thêm dải 4 ô
 * mã / trạng thái / ngày tạo / ngày sửa của màn chi tiết.
 */
export const ProductFormSkeleton = ({ summary = false }: { summary?: boolean }) => (
  <SkeletonStatus label="Đang tải thông tin sản phẩm..." className="space-y-4">
    {summary && (
      <div className="border-border bg-card grid grid-cols-2 gap-4 rounded-2xl border px-5 py-4 shadow-2xs sm:grid-cols-4 sm:gap-0">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="space-y-2 sm:px-5 sm:first:pl-0 sm:last:pr-0">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-24" />
          </div>
        ))}
      </div>
    )}

    <div className="space-y-4">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-16 w-full rounded-xl" />
    </div>
    <FormSectionSkeleton>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FieldSkeleton />
        <FieldSkeleton />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
      </div>
      {!summary && (
        <div className="w-full max-w-sm space-y-1.5">
          <FieldSkeleton />
          <Skeleton className="h-3 w-56 max-w-full" />
        </div>
      )}
      <div className="space-y-2">
        <FieldSkeleton />
        <Skeleton className="h-8 w-36 rounded-full" />
      </div>
    </FormSectionSkeleton>

    <FormSectionSkeleton>
      <FieldSkeleton />
      <FieldSkeleton tall />
    </FormSectionSkeleton>
    {!summary && (
      // Khối Gói Dịch Vụ lưu tạm của màn tạo: tiêu đề + nút Thêm gói + dòng gợi ý.
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-9 w-28 rounded-full" />
        </div>
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
    )}
    <ProductDocumentsSkeleton />
    {summary && (
      <>
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-32 w-full rounded-2xl" />
      </>
    )}
  </SkeletonStatus>
);

/** Fallback cấp route cho màn chi tiết (`summary`) và màn tạo sản phẩm: breadcrumb + tiêu đề + 3 nút + form. */
export const ProductFormPageSkeleton = ({ summary = false }: { summary?: boolean }) => (
  <div className="space-y-6">
    <Skeleton className="h-4 w-48" />
    <PageSkeleton withIcon actions={3}>
      <ProductFormSkeleton summary={summary} />
    </PageSkeleton>
  </div>
);
