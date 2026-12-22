"use client";

import { usePermissions } from "@/shared/auth/use-permissions";
import { SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";
import {
  CrmPageShellSkeleton,
  CrmKeyValueRowsSkeleton,
  CrmLinkRowsSkeleton,
} from "./CrmSkeletonParts";

/** Chi tiết tiềm năng: card thông tin (danh sách nhãn–giá trị) + card nhu cầu/ghi chú, rồi card cơ hội liên kết. */
export const CrmLeadDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải chi tiết tiềm năng..." className="space-y-6">
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCardSkeleton>
        <CrmKeyValueRowsSkeleton rows={13} />
      </SectionCardSkeleton>

      <SectionCardSkeleton>
        <div className="space-y-4">
          <div className="space-y-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-40" />
          </div>
          <div className="border-border/70 space-y-1 border-t pt-4">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        </div>
      </SectionCardSkeleton>
    </div>

    <SectionCardSkeleton>
      <CrmLinkRowsSkeleton rows={2} />
    </SectionCardSkeleton>
  </SkeletonStatus>
);

export const CrmLeadDetailPageSkeleton = ({ manage = false }: { manage?: boolean }) => {
  const { can } = usePermissions();
  const actions = manage
    ? Number(can("CrmLead.Delete")) + Number(can("CrmLead.Update")) + Number(can("CrmLead.Convert"))
    : 0;
  return (
    <CrmPageShellSkeleton breadcrumb={can("CrmLead.ReadAll")} withIcon actions={actions}>
      <CrmLeadDetailSkeleton />
    </CrmPageShellSkeleton>
  );
};
