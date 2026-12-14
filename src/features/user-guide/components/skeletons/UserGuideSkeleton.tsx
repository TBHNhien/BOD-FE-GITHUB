import { PageSkeleton, SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

const LINE_WIDTHS = ["w-full", "w-11/12", "w-4/5", "w-full", "w-2/3"] as const;

/** Khớp `UserGuideView`: chuỗi `SectionCard` chứa đoạn văn, vài thẻ có thêm bảng. */
export const UserGuideSkeleton = () => (
  <SkeletonStatus label="Đang tải hướng dẫn sử dụng..." className="space-y-5">
    {Array.from({ length: 4 }).map((_, idx) => (
      <SectionCardSkeleton key={idx} bodyClassName="space-y-4">
        <div className="space-y-2.5">
          {LINE_WIDTHS.map((width, lineIdx) => (
            <Skeleton key={lineIdx} className={`h-3.5 ${width}`} />
          ))}
        </div>
        {idx % 2 === 1 && <Skeleton className="h-40 w-full rounded-xl" />}
      </SectionCardSkeleton>
    ))}
  </SkeletonStatus>
);

/** Fallback cấp route: nhóm Hướng dẫn chỉ có một màn — không tab, không nút hành động. */
export const UserGuidePageSkeleton = () => (
  <PageSkeleton>
    <UserGuideSkeleton />
  </PageSkeleton>
);
