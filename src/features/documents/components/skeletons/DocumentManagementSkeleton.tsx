import {
  FilterToolbarSkeleton,
  PageSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

const GRID_CLASS = "grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2";

/** Thẻ tài liệu (khung cha có `@container`): icon + tên/tệp/thông tin + menu, hàng dưới là các nhãn. */
export const ManagedDocumentGridSkeleton = () => (
  <SkeletonStatus label="labels.documents.loadingDocuments" className={GRID_CLASS}>
    {Array.from({ length: 6 }).map((_, idx) => (
      <div
        key={idx}
        className="bg-card border-border flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
      >
        <div className="flex items-start gap-3">
          <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="size-8 shrink-0 rounded-full" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

/** Cột trái: cây thư mục, dòng con thụt vào dưới dòng gốc. */
export const ManagedFolderTreeSkeleton = ({
  label,
  showMeta,
}: {
  label: string;
  showMeta?: boolean;
}) => (
  <SkeletonStatus label={label} className="bg-card border-border rounded-2xl border p-2 shadow-2xs">
    {["", "pl-7", "pl-7", "pl-14", "pl-7", ""].map((indent, idx) => (
      <div key={idx} className={indent}>
        <div className="flex items-start gap-2 px-2 py-2">
          <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
          <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-48 max-w-full" />
            {showMeta && <Skeleton className="h-3 w-64 max-w-full" />}
          </div>
          <Skeleton className={showMeta ? "size-8 shrink-0 rounded-full" : "h-4 w-5 shrink-0"} />
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

/** Tab "Lịch sử đồng bộ": danh sách hàng trong một khung, mỗi hàng tên + dòng phụ + nhãn. */
export const ManagedRowListSkeleton = ({ label }: { label: string }) => (
  <SkeletonStatus
    label={label}
    className="bg-card border-border divide-border divide-y rounded-2xl border shadow-2xs"
  >
    {Array.from({ length: 6 }).map((_, idx) => (
      <div key={idx} className="flex items-start gap-3 px-4 py-3">
        <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-48 max-w-full" />
          <Skeleton className="h-3 w-64 max-w-full" />
        </div>
        <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
        <Skeleton className="size-8 shrink-0 rounded-full" />
      </div>
    ))}
  </SkeletonStatus>
);

/** Fallback cấp route (tab mặc định "Thư mục & tài liệu"): tab nhóm + 2 tab + cây thư mục | danh sách file. */
export const DocumentManagementPageSkeleton = () => (
  <PageSkeleton actions={3}>
    <div className="space-y-5">
      <TabsSkeleton tabs={4} />
      <TabsSkeleton tabs={2} />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          <ManagedFolderTreeSkeleton label="labels.documents.loadingDocuments" showMeta />
        </div>
        <div className="@container min-w-0 space-y-4 max-lg:hidden lg:col-span-7 xl:col-span-8">
          <Skeleton className="h-5 w-40" />
          <FilterToolbarSkeleton filters={1} />
          <ManagedDocumentGridSkeleton />
        </div>
      </div>
    </div>
  </PageSkeleton>
);
