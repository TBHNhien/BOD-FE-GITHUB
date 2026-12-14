import { Suspense } from "react";
import { CrmFunnelView, CrmFunnelSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmFunnelPage() {
  const fallback = (
    <PageSkeleton withIcon actions={1}>
      <CrmFunnelSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("CrmAnalytics", "FunnelRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmFunnelView />
      </Suspense>
    </PolicyGuard>
  );
}
