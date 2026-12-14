import { Suspense } from "react";
import { GeneralDashboardSkeleton, GeneralView } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function OverviewGeneralPage() {
  const fallback = (
    <PageSkeleton withIcon actions={1}>
      <GeneralDashboardSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "ExecutiveRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <GeneralView />
      </Suspense>
    </PolicyGuard>
  );
}
