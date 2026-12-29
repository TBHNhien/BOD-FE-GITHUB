"use client";

import { CompanyContactsSkeleton } from "@/features/partners";
import { usePermissions } from "@/shared/auth/use-permissions";
import { SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";
import {
  CrmPageShellSkeleton,
  CrmKeyValueRowsSkeleton,
  CrmKpiCardsSkeleton,
  times,
} from "./CrmSkeletonParts";

/** Chi tiết cơ hội: 4 KPI → card tiến trình 5 bước + chuyển nhanh giai đoạn → thông tin | lịch sử giai đoạn → đại diện → danh sách liên hệ. */
export const CrmOpportunityDetailSkeleton = ({ readOnly = false }: { readOnly?: boolean }) => (
  <SkeletonStatus label="labels.crm.loadingOpportunityDetails" className="space-y-6">
    <CrmKpiCardsSkeleton count={4} className="grid grid-cols-2 gap-4 xl:grid-cols-4" />

    <SectionCardSkeleton>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {times(5).map((idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 px-2 py-1">
              <Skeleton className="size-10 rounded-full" />
              <Skeleton className="h-5 w-20 max-w-full" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
        {!readOnly && (
          <div className="border-border/70 flex flex-wrap items-center gap-2 border-t pt-4">
            <Skeleton className="mr-1 h-4 w-24" />
            {times(4).map((idx) => (
              <Skeleton key={idx} className="h-8 w-24 rounded-full" />
            ))}
          </div>
        )}
      </div>
    </SectionCardSkeleton>

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCardSkeleton>
        <CrmKeyValueRowsSkeleton rows={12} />
      </SectionCardSkeleton>

      <SectionCardSkeleton>
        <div className="divide-border divide-y">
          {times(4).map((idx) => (
            <div key={idx} className="space-y-1 py-3 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-4 w-28" />
            </div>
          ))}
        </div>
      </SectionCardSkeleton>
    </div>
    <SectionCardSkeleton>
      <CrmKeyValueRowsSkeleton rows={1} />
    </SectionCardSkeleton>
    <CompanyContactsSkeleton withAction={false} />
  </SkeletonStatus>
);

export const CrmOpportunityDetailPageSkeleton = ({ manage = false }: { manage?: boolean }) => {
  const { can } = usePermissions();
  const actions = manage
    ? Number(can("CrmOpportunity.Delete")) +
      Number(can("CrmOpportunity.Update")) +
      2 * Number(can("CrmOpportunity.Close"))
    : 0;
  return (
    <CrmPageShellSkeleton
      breadcrumb={can("CrmOpportunity.ReadAll") || can("CrmAnalytics.FunnelRead")}
      withIcon
      actions={actions}
    >
      <CrmOpportunityDetailSkeleton readOnly={!manage || !can("CrmOpportunity.Update")} />
    </CrmPageShellSkeleton>
  );
};
