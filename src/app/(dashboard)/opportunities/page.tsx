import { Suspense } from "react";
import { CrmPipelineView } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function OpportunitiesManagePage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmOpportunity", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmPipelineView mode="manage" />
      </Suspense>
    </PolicyGuard>
  );
}
