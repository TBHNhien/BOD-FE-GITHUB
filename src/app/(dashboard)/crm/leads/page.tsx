import { Suspense } from "react";
import { CrmLeadListView, CrmLeadListSkeleton, CrmPageShellSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmListPage() {
  const fallback = (
    <CrmPageShellSkeleton withIcon>
      <CrmLeadListSkeleton showKpi={false} />
    </CrmPageShellSkeleton>
  );
  return (
    <PolicyGuard policies={[buildPolicy("CrmLead", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmLeadListView mode="view" />
      </Suspense>
    </PolicyGuard>
  );
}
