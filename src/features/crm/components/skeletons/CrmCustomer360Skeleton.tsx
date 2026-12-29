"use client";

import { PageSkeleton, SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";
import { usePermissions } from "@/shared/auth/use-permissions";
import { CompanyContactsSkeleton } from "@/features/partners";
import { CrmKeyValueRowsSkeleton, CrmKpiCardsSkeleton, times } from "./CrmSkeletonParts";

/** Khớp form hồ sơ 2 cột cho người có quyền sửa; người chỉ xem giữ các dòng thông tin. */
export const CrmCustomer360Skeleton = ({ page = false }: { page?: boolean }) => {
  const { can } = usePermissions();
  const content = (
    <SkeletonStatus label="labels.crm.loadingCustomerProfile" className="space-y-6">
      <CrmKpiCardsSkeleton
        count={4}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      />

      <div>
        <div className="border-border bg-card inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border p-1 shadow-2xs">
          {times(5).map((idx) => (
            <Skeleton key={idx} className="h-8 w-28 rounded-full" />
          ))}
        </div>
        <div className="mt-6 space-y-6">
          <SectionCardSkeleton>
            {can("CrmCustomer.Update") ? (
              <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                <div className="flex items-center gap-4 lg:col-span-2">
                  <Skeleton className="size-16 rounded-2xl" />
                  <Skeleton className="h-9 w-40 rounded-full" />
                </div>
                {times(10).map((idx) => (
                  <div
                    key={idx}
                    className={
                      idx === 2 || idx === 3 ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : undefined
                    }
                  >
                    {times(idx === 2 || idx === 3 ? 2 : 1).map((field) => (
                      <div key={field} className="space-y-1.5">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton
                          className={idx === 9 ? "h-20 w-full rounded-lg" : "h-9 w-full rounded-lg"}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <CrmKeyValueRowsSkeleton rows={10} />
            )}
          </SectionCardSkeleton>
          <CompanyContactsSkeleton />
        </div>
      </div>
    </SkeletonStatus>
  );
  return page ? (
    <PageSkeleton
      breadcrumb
      withIcon
      actions={Number(can("CrmCustomer.Update")) + Number(can("CrmOpportunity.Create"))}
    >
      {content}
    </PageSkeleton>
  ) : (
    content
  );
};
