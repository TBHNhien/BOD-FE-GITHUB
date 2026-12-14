import { Suspense } from "react";
import { HrDashboardSkeleton, HrView } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function OverviewHrPage() {
  const fallback = (
    <PageSkeleton withIcon actions={1}>
      <HrDashboardSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "ExecutiveRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <HrView />
      </Suspense>
    </PolicyGuard>
  );
}
