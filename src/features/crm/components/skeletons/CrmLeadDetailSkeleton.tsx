"use client";

import { usePermissions } from "@/shared/auth/use-permissions";
import { SectionCardSkeleton, SkeletonStatus } from "@/shared/components";
import { CompanyContactsSkeleton } from "@/features/partners";
import {
  CrmPageShellSkeleton,
  CrmKeyValueRowsSkeleton,
  CrmLinkRowsSkeleton,
} from "./CrmSkeletonParts";

export const CrmLeadRepresentativeSkeleton = () => (
  <SectionCardSkeleton>
    <CrmKeyValueRowsSkeleton rows={1} />
  </SectionCardSkeleton>
);

/** Lead/công ty + phân loại → đại diện → toàn bộ liên hệ từ Lead → cơ hội. */
export const CrmLeadDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải chi tiết tiềm năng..." className="space-y-6">
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCardSkeleton>
        <CrmKeyValueRowsSkeleton rows={4} />
      </SectionCardSkeleton>

      <SectionCardSkeleton>
        <CrmKeyValueRowsSkeleton rows={8} />
      </SectionCardSkeleton>
    </div>

    <CrmLeadRepresentativeSkeleton />
    <CompanyContactsSkeleton withAction={false} />

    <SectionCardSkeleton>
      <CrmLinkRowsSkeleton rows={2} />
    </SectionCardSkeleton>
  </SkeletonStatus>
);

export const CrmLeadDetailPageSkeleton = ({ manage = false }: { manage?: boolean }) => {
  const { can } = usePermissions();
  const actions = manage
    ? Number(can("CrmLead.Delete")) +
      Number(can("CrmLead.Update")) +
      Number(can("CrmLead.Convert")) +
      Number(can("CrmLead.Update") || can("CrmLead.Convert"))
    : 0;
  return (
    <CrmPageShellSkeleton breadcrumb={can("CrmLead.ReadAll")} withIcon actions={actions}>
      <CrmLeadDetailSkeleton />
    </CrmPageShellSkeleton>
  );
};
