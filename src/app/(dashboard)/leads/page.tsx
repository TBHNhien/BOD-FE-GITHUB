import { Suspense } from "react";
import { CrmLeadListView, CrmLeadListSkeleton, CrmSettingsSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmLeadsPage() {
  const fallback = (
    <PageSkeleton actions={1}>
      <CrmSettingsSkeleton>
        <CrmLeadListSkeleton />
      </CrmSettingsSkeleton>
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("CrmLead", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmLeadListView mode="manage" />
      </Suspense>
    </PolicyGuard>
  );
}
