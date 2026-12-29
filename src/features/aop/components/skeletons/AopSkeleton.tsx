import { StructureDonutCardSkeleton } from "@/features/dashboard";
import {
  ChartSkeleton,
  OverviewGroupSkeleton,
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  TabsSkeleton,
} from "@/shared/components";

const AopPlanBalanceSkeleton = () => (
  <OverviewGroupSkeleton>
    <div className="@container">
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 items-stretch gap-4 @min-[40rem]:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="bg-card border-border flex min-w-0 flex-col items-center rounded-2xl border px-4 py-3.5 shadow-2xs"
          >
            <div className="inline-flex items-start justify-center gap-2">
              <Skeleton className="size-4 shrink-0" />
              <Skeleton className="h-4 w-36 max-w-full" />
            </div>
            <Skeleton className="mt-2 h-8 w-40 max-w-full" />
          </div>
        ))}
      </div>
    </div>
  </OverviewGroupSkeleton>
);
const DocumentsSkeleton = ({ editable = false }: { editable?: boolean }) => {
  const content = (
    <>
      {editable && <Skeleton className="mb-4 h-4 w-56 max-w-full" />}
      <div className="divide-border divide-y">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="min-w-0 flex-1 basis-52 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="h-8 w-36 rounded-full" />
          </div>
        ))}
      </div>
    </>
  );
  return editable ? (
    <SectionCardSkeleton headerRight>{content}</SectionCardSkeleton>
  ) : (
    <OverviewGroupSkeleton>{content}</OverviewGroupSkeleton>
  );
};
export const AopSkeleton = ({ view = "year" }: { view?: "year" | "month" }) => (
  <div className="space-y-7">
    <AopPlanBalanceSkeleton />
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SectionCardSkeleton>
          <ChartSkeleton />
          <Skeleton className="mt-4 h-3 w-56" />
        </SectionCardSkeleton>
        <StructureDonutCardSkeleton rows={5} legendLayout="below-split" />
      </div>
    </OverviewGroupSkeleton>
    {view === "month" ? (
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <StructureDonutCardSkeleton rows={3} legendLayout="below-split" />
        <DocumentsSkeleton />
      </div>
    ) : (
      <DocumentsSkeleton />
    )}
  </div>
);
export const AopPageSkeleton = ({ view = "year" }: { view?: "year" | "month" }) => (
  <PageSkeleton withIcon actions={1}>
    <AopSkeleton view={view} />
  </PageSkeleton>
);
export const AopManagementPageSkeleton = ({ tab = "expenses" }: { tab?: string }) => (
  <PageSkeleton withIcon actions={3}>
    <div className="space-y-5">
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">
        <div className="min-w-0 space-y-5 xl:col-span-2">
          <TabsSkeleton tabs={12} />
          <SectionCardSkeleton>
            <TabsSkeleton tabs={2} />
            <div className="@container mt-6">
              <div className="grid grid-cols-1 gap-4 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
                {Array.from({ length: tab === "expenses" ? 5 : 3 }, (_, index) => (
                  <div key={index}>
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="mt-2 h-9 w-full rounded-lg" />
                  </div>
                ))}
              </div>
            </div>
            <Skeleton className="mt-6 h-20 w-full" />
            <Skeleton className="mt-4 h-12 w-full" />
          </SectionCardSkeleton>
        </div>
        <DocumentsSkeleton editable />
      </div>
    </div>
  </PageSkeleton>
);
