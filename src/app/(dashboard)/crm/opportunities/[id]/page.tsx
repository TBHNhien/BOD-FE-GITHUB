import { Suspense } from "react";
import { CrmOpportunityDetailView } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default async function CrmOpportunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmOpportunity", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmOpportunityDetailView id={id} mode="view" />
      </Suspense>
    </PolicyGuard>
  );
}
