import { Suspense } from "react";
import { CrmOpportunityDetailView } from "@/features/crm-demo";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface CrmOpportunityDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CrmOpportunityDetailPage({ params }: CrmOpportunityDetailPageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmOpportunityDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
