import { Suspense } from "react";
import { CrmOpportunityDetailView, CrmOpportunityDetailPageSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default async function CrmOpportunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fallback = <CrmOpportunityDetailPageSkeleton manage />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmOpportunity", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmOpportunityDetailView id={id} mode="manage" />
      </Suspense>
    </PolicyGuard>
  );
}
