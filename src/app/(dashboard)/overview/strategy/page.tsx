import { Suspense } from "react";
import { StrategyView } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function OverviewStrategyPage() {
  const fallback = <PageLoading variant="dashboard" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "ExecutiveRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <StrategyView />
      </Suspense>
    </PolicyGuard>
  );
}
