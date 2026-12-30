import { SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

export const ProductDocumentsSkeleton = ({ readOnly = false }: { readOnly?: boolean }) => (
  <SkeletonStatus className="space-y-4">
    <SectionCardSkeleton headerRight={!readOnly}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {[0, 1].map((key) => (
          <div key={key} className="space-y-3">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-9 w-32 rounded-full" />
          </div>
        ))}
      </div>
    </SectionCardSkeleton>
  </SkeletonStatus>
);
