import { Suspense } from "react";
import { CrmPipelineView, CrmPipelineSkeleton, CrmSettingsSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmOpportunitiesPage() {
  const fallback = (
    <PageSkeleton actions={1}>
      <CrmSettingsSkeleton>
        <CrmPipelineSkeleton />
      </CrmSettingsSkeleton>
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("CrmOpportunity", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmPipelineView mode="manage" />
      </Suspense>
    </PolicyGuard>
  );
}
