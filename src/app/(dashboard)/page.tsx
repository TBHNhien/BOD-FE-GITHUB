import { Suspense } from "react";
import { DashboardView, ExecutiveDashboardSkeleton } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DashboardPage() {
  const fallback = (
    <PageSkeleton withIcon actions={1}>
      <ExecutiveDashboardSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "ExecutiveRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <DashboardView />
      </Suspense>
    </PolicyGuard>
  );
}
