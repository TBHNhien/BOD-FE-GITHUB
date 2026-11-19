import { Suspense } from "react";
import { DashboardView } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DashboardPage() {
  const fallback = <PageLoading variant="dashboard" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "ExecutiveRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <DashboardView />
      </Suspense>
    </PolicyGuard>
  );
}
