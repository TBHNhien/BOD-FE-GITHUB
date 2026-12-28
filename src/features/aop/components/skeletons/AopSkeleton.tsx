import { StructureDonutCardSkeleton } from "@/features/dashboard";
import {
  ChartSkeleton,
  OverviewGroupSkeleton,
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  TabsSkeleton,
} from "@/shared/components";

const AopPlanBalanceSkeleton = ({ monthly = false }: { monthly?: boolean }) => (
  <SectionCardSkeleton className="@container">
    <div className="grid grid-cols-1 items-start gap-5 @min-[40rem]:grid-cols-2">
      <div className="flex flex-col items-start gap-2 @min-[40rem]:flex-row @min-[40rem]:flex-wrap @min-[40rem]:items-baseline @min-[40rem]:gap-x-4">
        <Skeleton className="h-6 w-56 max-w-full" />
        <Skeleton className="h-9 w-40 max-w-full" />
      </div>
      <div className="grid max-w-xl grid-cols-1 items-start gap-4 @min-[18rem]:grid-cols-2 @min-[40rem]:max-w-none">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="min-w-0">
            <Skeleton className="h-4 w-36 max-w-full" />
            <Skeleton className="mt-1 h-5 w-24 max-w-full @min-[40rem]:h-7" />
            {monthly && <Skeleton className="mt-1 h-3 w-40 max-w-full" />}
          </div>
        ))}
      </div>
    </div>
  </SectionCardSkeleton>
);
const DocumentsSkeleton = ({ editable = false }: { editable?: boolean }) => (
  <SectionCardSkeleton headerRight={editable} className="@container">
    {editable && <Skeleton className="mb-4 h-9 w-40 rounded-full" />}
    <div className="grid grid-cols-1 gap-5 @min-[40rem]:grid-cols-2">
      <div className="space-y-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-8 w-36 rounded-full" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-8 w-36 rounded-full" />
      </div>
    </div>
  </SectionCardSkeleton>
);
export const AopSkeleton = ({ view = "year" }: { view?: "year" | "month" }) => (
  <div className="space-y-7">
    <AopPlanBalanceSkeleton monthly={view === "month"} />
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SectionCardSkeleton>
          <ChartSkeleton />
          <Skeleton className="mt-4 h-3 w-56" />
          {view === "month" && <Skeleton className="mt-4 h-4 w-full" />}
        </SectionCardSkeleton>
        <StructureDonutCardSkeleton rows={5} legendLayout="below-split" />
      </div>
    </OverviewGroupSkeleton>
    {view === "month" && (
      <>
        <OverviewGroupSkeleton>
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <SectionCardSkeleton className="@container">
              <div className="divide-border divide-y">
                {Array.from({ length: 2 }, (_, index) => (
                  <div key={index} className="space-y-4 py-4">
                    <Skeleton className="h-4 w-48 max-w-full" />
                    <div className="grid grid-cols-1 gap-4 @min-[18rem]:grid-cols-2">
                      <Skeleton className="h-10 w-32" />
                      <Skeleton className="h-10 w-32" />
                    </div>
                  </div>
                ))}
              </div>
              <Skeleton className="mt-4 h-8 w-full" />
            </SectionCardSkeleton>
            <SectionCardSkeleton>
              <div className="divide-border divide-y">
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} className="py-4">
                    <Skeleton className="h-5 w-full" />
                  </div>
                ))}
              </div>
              <Skeleton className="mt-4 h-8 w-full" />
            </SectionCardSkeleton>
          </div>
        </OverviewGroupSkeleton>
        <OverviewGroupSkeleton>
          <div className="space-y-5">
            <SectionCardSkeleton>
              <Skeleton className="h-4 w-full" />
            </SectionCardSkeleton>
            <DocumentsSkeleton />
          </div>
        </OverviewGroupSkeleton>
      </>
    )}
    {view === "year" && <DocumentsSkeleton />}
    {view === "year" && (
      <section className="space-y-4">
        <Skeleton className="h-4 w-48" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} className="border-border bg-card rounded-2xl border p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="mt-1 h-3 w-28" />
                </div>
                <Skeleton className="h-8 w-24" />
              </div>
              <div className="mt-4 space-y-3">
                {Array.from({ length: 2 }, (_, row) => (
                  <div key={row} className="space-y-1">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-2 w-full rounded-full" />
                  </div>
                ))}
              </div>
              <div className="border-border mt-4 border-t pt-4">
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    )}
  </div>
);
export const AopPageSkeleton = ({ view = "year" }: { view?: "year" | "month" }) => (
  <PageSkeleton withIcon actions={1} breadcrumb={view === "month"}>
    <AopSkeleton view={view} />
  </PageSkeleton>
);
export const AopManagementPageSkeleton = ({ tab = "expenses" }: { tab?: string }) => (
  <PageSkeleton withIcon actions={3}>
    <div className="space-y-5">
      <TabsSkeleton tabs={5} />
      <TabsSkeleton tabs={12} />
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <SectionCardSkeleton>
            <TabsSkeleton tabs={2} />
            <div className="@container mt-6">
              <div className="grid grid-cols-1 gap-4 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
                {Array.from({ length: tab === "expenses" ? 5 : 6 }, (_, index) => (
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
