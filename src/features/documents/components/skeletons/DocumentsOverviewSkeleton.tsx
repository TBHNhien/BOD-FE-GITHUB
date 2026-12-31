import { Skeleton, SkeletonStatus } from "@/shared/components";
import { ManagedFolderTreeSkeleton } from "./DocumentManagementSkeleton";

const times = (count: number) => Array.from({ length: count }, (_, idx) => idx);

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

/** Lúc mới vào, cột phải là các thư mục ngoài cùng (`FolderCards`). */
const FolderCardGridSkeleton = () => (
  <SkeletonStatus label="labels.documents.loadingDocumentLibrary" className="@container">
    <div className="grid grid-cols-1 gap-3.5 @min-[36rem]:grid-cols-2">
      {times(4).map((idx) => (
        <div
          key={idx}
          className="border-border bg-card flex items-start gap-3 rounded-xl border p-4"
        >
          <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
          <div className="min-w-0 flex-1 space-y-1">
            <Skeleton className="h-5 w-32 max-w-full" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
      ))}
    </div>
  </SkeletonStatus>
);

/** 5.1 Tổng Quan - Tài Liệu: cây thư mục (cột trái) + lưới thẻ thư mục 2 cột có ô tìm ở header (cột phải). */
export const DocumentsOverviewSkeleton = () => (
  <div className="grid grid-cols-1 gap-5 lg:h-[calc(100dvh-7.5rem-var(--page-bar-h,0px))] lg:grid-cols-12 lg:grid-rows-1 lg:overflow-hidden">
    <div className="min-w-0 lg:col-span-5 xl:col-span-4">
      <ManagedFolderTreeSkeleton label="labels.documents.loadingDocumentLibrary" />
    </div>

    {/* Khung chép từ `SectionCardSkeleton` vì header bên phải là ô tìm kiếm (khối chung chỉ có vạch chữ ngắn). */}
    <div className="bg-card border-border rounded-2xl border p-4 shadow-2xs max-lg:hidden lg:col-span-7 xl:col-span-8">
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
        <FolderCardGridSkeleton />
      </div>
    </div>
  </div>
);
