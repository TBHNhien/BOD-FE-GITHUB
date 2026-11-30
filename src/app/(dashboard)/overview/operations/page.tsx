import { Suspense } from "react";
import { OperationsView } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function OverviewOperationsPage() {
  const fallback = <PageLoading variant="dashboard" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "ExecutiveRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <OperationsView />
      </Suspense>
    </PolicyGuard>
  );
}
