import type { ReactNode } from "react";
import {
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

const FormSectionSkeleton = ({ children }: { children: ReactNode }) => (
  <div className="border-border bg-card min-w-0 rounded-2xl border p-6 shadow-2xs">
    <div className="mb-5 flex items-start gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <Skeleton className="mt-2.5 h-5 w-44" />
    </div>
    <div className="min-w-0 space-y-4">{children}</div>
  </div>
);

const Fields = ({ count, tall = false }: { count: number; tall?: boolean }) =>
  Array.from({ length: count }).map((_, idx) => (
    <div key={idx} className="space-y-2">
      <Skeleton className="h-3.5 w-28" />
      <Skeleton className={tall ? "h-20 w-full rounded-lg" : "h-9 w-full rounded-lg"} />
    </div>
  ));

/** Ba thẻ của `ProjectFormFields`: Thông tin chung → Nhân sự → Lịch trình (cùng lớp lưới với form thật). */
const ProjectFormBody = () => (
  <div className="space-y-4">
    <FormSectionSkeleton>
      <div className="mb-4 flex items-center gap-4">
        <Skeleton className="size-16 shrink-0 rounded-2xl" />
        <div className="min-w-0 space-y-2">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-8 w-32 rounded-full" />
        </div>
      </div>
      {/* Tên · Trạng thái · Khách hàng · Đại diện KH · Sales · Lĩnh vực */}
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Fields count={6} />
      </div>
      {/* Mô tả | Mục tiêu */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Fields count={2} tall />
      </div>
    </FormSectionSkeleton>

    {/* Cơ cấu nhân sự: dòng tổng + mỗi vai trò 2 cột (tên · tạm tính / số lượng). Số vai trò động — phác 6 vai trò mặc định. */}
    <FormSectionSkeleton>
      <Skeleton className="mb-4 h-4 w-64 max-w-full" />
      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="border-border space-y-3 border-t pt-4">
            <div className="flex items-center justify-between gap-4">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Fields count={1} />
          </div>
        ))}
      </div>
    </FormSectionSkeleton>

    <FormSectionSkeleton>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Fields count={3} />
      </div>
    </FormSectionSkeleton>
  </div>
);

/** Khớp `ProjectMilestonesSection`: thanh vòng số 01–05 + 5 thẻ (biểu tượng · tên · Trạng Thái · Dự Kiến · Thực Tế), cuộn ngang khi hẹp (lưu bằng nút đầu trang). */
const MilestonesSkeleton = () => (
  <SectionCardSkeleton bodyClassName="space-y-4">
    <div className="-mx-1 overflow-x-auto px-1 pb-1">
      <div className="flex min-w-max items-stretch">
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="flex w-60 shrink-0 grow flex-col gap-3">
            <div className="flex items-center">
              <span
                className={
                  index === 0 ? "invisible flex-1" : "border-border flex-1 border-t-2 border-dashed"
                }
              />
              <Skeleton className="size-8 shrink-0 rounded-full" />
              <span
                className={
                  index === 4 ? "invisible flex-1" : "border-border flex-1 border-t-2 border-dashed"
                }
              />
            </div>
            <div className="border-border mx-1.5 flex flex-1 flex-col items-center gap-3 rounded-2xl border px-3 py-4">
              <Skeleton className="size-16 rounded-full" />
              <Skeleton className="h-5 w-28" />
              <div className="w-full space-y-3">
                <Fields count={3} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SectionCardSkeleton>
);

/** Khớp màn chi tiết dự án: dải sức khoẻ (`ProjectHealthStrip`) + 3 tab + form tab "Thông tin" + Tiến Trình. */
export const ProjectDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải thông tin dự án..." className="space-y-4">
    <div className="border-border bg-card grid grid-cols-1 gap-5 rounded-2xl border px-5 py-4 shadow-2xs lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-2.5 w-full rounded-full" />
      </div>
      <div className="border-border/70 border-t pt-4 lg:border-t-0 lg:pt-0">
        <div className="space-y-2 py-1 sm:px-5">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </div>

    <div>
      <TabsSkeleton tabs={3} />
      <div className="mt-4 space-y-4">
        <ProjectFormBody />
        <MilestonesSkeleton />
      </div>
    </div>
  </SkeletonStatus>
);

/** Fallback cấp route của màn chi tiết: breadcrumb + tiêu đề + (Quay lại, Lưu) + thân. */
export const ProjectDetailPageSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-4 w-48" />
    <PageSkeleton actions={2}>
      <ProjectDetailSkeleton />
    </PageSkeleton>
  </div>
);

/** Fallback cấp route của màn tạo dự án: breadcrumb + tiêu đề + 3 nút + form (không có dải sức khoẻ, không tab). */
export const ProjectCreatePageSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-4 w-48" />
    <PageSkeleton actions={3}>
      <SkeletonStatus label="Đang tải biểu mẫu dự án...">
        <ProjectFormBody />
      </SkeletonStatus>
    </PageSkeleton>
  </div>
);
