import {
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

const LINE_WIDTHS = ["w-full", "w-11/12", "w-4/5"] as const;

/** Một khối hướng dẫn: 3 ô bước (Bạn nhập → Hệ thống tính → Màn hình hiện), khớp `GuideBlockCard`. */
const GuideBlockSkeleton = () => (
  <SectionCardSkeleton>
    <div className="@container">
      <div className="grid grid-cols-1 gap-2 @min-[56rem]:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Skeleton key={idx} className="h-40 w-full rounded-xl" />
        ))}
      </div>
    </div>
  </SectionCardSkeleton>
);

/** Khớp `UserGuideView`: thẻ Đọc trước khi nhập → thanh 6 tab → tiêu đề màn + các khối 3 bước. */
export const UserGuideSkeleton = () => (
  <SkeletonStatus label="labels.userGuide.loadingUserGuide" className="space-y-5">
    <SectionCardSkeleton bodyClassName="space-y-2.5">
      {LINE_WIDTHS.map((width) => (
        <Skeleton key={width} className={`h-3.5 ${width}`} />
      ))}
    </SectionCardSkeleton>
    <Skeleton className="h-9 w-full rounded-full sm:max-w-xl" />
    <TabsSkeleton tabs={6} />
    <div className="space-y-4">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-3.5 w-64" />
      {Array.from({ length: 3 }).map((_, idx) => (
        <GuideBlockSkeleton key={idx} />
      ))}
    </div>
  </SkeletonStatus>
);

/** Fallback cấp route của trang Hướng dẫn sử dụng. */
export const UserGuidePageSkeleton = () => (
  <PageSkeleton>
    <UserGuideSkeleton />
  </PageSkeleton>
);
