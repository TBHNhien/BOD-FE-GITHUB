import { Suspense } from "react";
import { CrmLeadDetailView, CrmLeadDetailPageSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default async function CrmLeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fallback = <CrmLeadDetailPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmLead", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmLeadDetailView id={id} mode="view" />
      </Suspense>
    </PolicyGuard>
  );
}
