import {
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

export const DxProvinceConfigPageSkeleton = () => (
  <PageSkeleton actions={2}>
    <div className="space-y-5">
      <TabsSkeleton tabs={6} />
      <SectionCardSkeleton>
        <SkeletonStatus
          label="labels.digitalTransformRevenue.loadingDisplayedProvinceSettings"
          className="space-y-5"
        >
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-60 max-w-full" />
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-4 w-full" />
          </div>
          <Skeleton className="h-5 w-full" />
        </SkeletonStatus>
      </SectionCardSkeleton>
    </div>
  </PageSkeleton>
);
