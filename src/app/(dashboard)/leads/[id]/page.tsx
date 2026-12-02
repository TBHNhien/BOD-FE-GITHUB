import { Suspense } from "react";
import { CrmLeadDetailView } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default async function LeadManageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmLead", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmLeadDetailView id={id} mode="manage" />
      </Suspense>
    </PolicyGuard>
  );
}
