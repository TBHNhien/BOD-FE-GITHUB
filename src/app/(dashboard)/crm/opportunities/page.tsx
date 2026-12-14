import { Suspense } from "react";
import { CrmPipelineView, CrmOpportunityListSkeleton, CrmPageShellSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmListPage() {
  const fallback = (
    <CrmPageShellSkeleton withIcon>
      <CrmOpportunityListSkeleton />
    </CrmPageShellSkeleton>
  );
  return (
    <PolicyGuard policies={[buildPolicy("CrmOpportunity", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmPipelineView mode="view" />
      </Suspense>
    </PolicyGuard>
  );
}
