import { Suspense } from "react";
import { CrmFunnelView } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmFunnelPage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmAnalytics", "FunnelRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmFunnelView />
      </Suspense>
    </PolicyGuard>
  );
}
