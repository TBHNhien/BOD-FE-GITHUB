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
    <Skeleton className={tall ? "h-20 w-full rounded-lg" : "h-9 w-full rounded-lg"} />
  </div>
);

/** Khớp `RoleFormFields`: thẻ Thông tin chung (lưới 2 cột) + thẻ ma trận quyền (`RolePolicyMatrix`). */
export const RoleFormSkeleton = () => (
  <SkeletonStatus label="Đang tải thông tin vai trò..." className="space-y-5">
    <FormSectionSkeleton>
      <div className="grid gap-4 md:grid-cols-2">
        <FieldSkeleton />
        <div />
        <FieldSkeleton />
        <FieldSkeleton />
        <div className="md:col-span-2">
          <FieldSkeleton tall />
        </div>
        <div className="md:col-span-2">
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      </div>
    </FormSectionSkeleton>

    <FormSectionSkeleton>
      <div className="space-y-3">
        <Skeleton className="h-3 w-64 max-w-full" />
        <div className="border-border grid overflow-hidden rounded-2xl border md:grid-cols-[15rem_minmax(0,1fr)]">
          <div className="border-border bg-muted/30 flex gap-1.5 overflow-hidden border-b p-2 md:flex-col md:border-r md:border-b-0">
            {Array.from({ length: 6 }).map((_, idx) => (
              <Skeleton key={idx} className="h-10 w-36 shrink-0 rounded-full md:w-full" />
            ))}
          </div>
          <div className="min-w-0">
            <div className="border-border flex flex-wrap items-center gap-3 border-b px-4 py-3.5 md:px-5">
              <Skeleton className="size-9 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-40 max-w-full" />
              </div>
              <Skeleton className="h-8 w-24 rounded-full" />
            </div>
            <div className="divide-border divide-y">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="space-y-2.5 px-4 py-4 md:px-5">
                  <Skeleton className="h-4 w-44 max-w-full" />
                  <Skeleton className="h-14 w-full rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </FormSectionSkeleton>
  </SkeletonStatus>
);

/** Fallback cấp route cho màn chi tiết và màn tạo vai trò: breadcrumb + tiêu đề + 3 nút + form. */
export const RoleFormPageSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-4 w-48" />
    <PageSkeleton actions={3}>
      <RoleFormSkeleton />
    </PageSkeleton>
  </div>
);
