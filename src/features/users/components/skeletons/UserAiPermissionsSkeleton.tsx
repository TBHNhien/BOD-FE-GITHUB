import { SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

export const UserAiPermissionsSkeleton = ({ canUpdate = false }: { canUpdate?: boolean }) => (
  <SkeletonStatus label="labels.users.loadingAiPermissions">
    <SectionCardSkeleton>
      <div className="divide-border divide-y">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="flex items-center justify-between gap-4 py-3">
            <Skeleton className="h-5 w-64 max-w-full" />
            <Skeleton className="h-5 w-9 shrink-0 rounded-full" />
          </div>
        ))}
      </div>
      {canUpdate && <Skeleton className="mt-4 h-9 w-full rounded-full sm:w-40" />}
    </SectionCardSkeleton>
  </SkeletonStatus>
);
