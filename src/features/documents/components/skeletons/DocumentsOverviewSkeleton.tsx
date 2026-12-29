import { SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

const times = (count: number) => Array.from({ length: count }, (_, idx) => idx);

/** Số thư mục con phác cho 3 nhánh gốc (cây thật lấy từ BE nên số nhánh có thể khác). */
const SUB_FOLDER_COUNTS = [4, 3, 2] as const;

/** Lưới thẻ tài liệu 2 cột — dùng riêng khi cây đã có mà danh sách còn đang tải. */
export const DocumentCardGridSkeleton = () => (
  <div className="@container">
    <div className="grid grid-cols-1 gap-3.5 @min-[36rem]:grid-cols-2">
      {times(4).map((idx) => (
        <div
          key={idx}
          className="border-border bg-card flex flex-col gap-2.5 rounded-xl border p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-start gap-2.5">
              <Skeleton className="size-9 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1 space-y-1">
                <Skeleton className="h-5 w-48 max-w-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
            <Skeleton className="h-5 w-10 shrink-0" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
          <div className="border-border mt-auto flex flex-wrap items-center justify-between gap-1.5 border-t pt-2.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-12" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** 5.1 Tổng Quan - Tài Liệu: cây thư mục (cột trái) + lưới thẻ tài liệu 2 cột có ô tìm ở header (cột phải). */
export const DocumentsOverviewSkeleton = () => (
  <SkeletonStatus
    label="labels.documents.loadingDocumentLibrary"
    className="grid grid-cols-1 gap-5 lg:h-[calc(100dvh-7.5rem-var(--page-bar-h,0px))] lg:grid-cols-12 lg:grid-rows-1 lg:overflow-hidden"
  >
    <SectionCardSkeleton className="lg:col-span-4 xl:col-span-3">
      <div className="divide-border divide-y">
        {SUB_FOLDER_COUNTS.map((subCount, folderIdx) => (
          <div key={folderIdx} className="py-2 first:pt-0 last:pb-0">
            <div className="flex items-center gap-2 py-1.5 pr-2 pl-7">
              <Skeleton className="size-8 shrink-0 rounded-lg" />
              <Skeleton className="h-5 w-28" />
              <Skeleton className="ml-auto h-5 w-7 shrink-0 rounded-full" />
            </div>
            <div className="border-border ml-3 border-l pl-1.5">
              {times(subCount).map((subIdx) => (
                <div key={subIdx} className="flex items-center gap-2 py-2 pr-2 pl-7">
                  <Skeleton className="size-4 shrink-0" />
                  <Skeleton className="h-4 w-32 max-w-full" />
                  <Skeleton className="ml-auto h-4 w-3 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionCardSkeleton>

    {/* Khung chép từ `SectionCardSkeleton` vì header bên phải là ô tìm kiếm (khối chung chỉ có vạch chữ ngắn). */}
    <div className="bg-card border-border rounded-2xl border p-4 shadow-2xs max-lg:hidden lg:col-span-8 xl:col-span-9">
      <div className="border-border -mx-4 flex flex-wrap items-center justify-between gap-3 border-b px-4 pb-3">
        <div className="flex items-center gap-2">
          <Skeleton className="size-4 shrink-0 rounded-sm" />
          <Skeleton className="h-4 w-36" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-9 w-36 rounded-full" />
          <Skeleton className="h-9 w-56 rounded-full sm:w-64" />
        </div>
      </div>
      <div className="mt-4">
        <Skeleton className="mb-4 h-4 w-2/3" />
        <DocumentCardGridSkeleton />
      </div>
    </div>
  </SkeletonStatus>
);
