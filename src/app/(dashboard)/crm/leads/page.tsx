import { Suspense } from "react";
import { CrmLeadListView } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmLeadsPage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmLead", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmLeadListView mode="view" />
      </Suspense>
    </PolicyGuard>
  );
}
