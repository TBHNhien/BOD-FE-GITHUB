import { Suspense } from "react";
import { GeneralView } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function OverviewGeneralPage() {
  const fallback = <PageLoading variant="dashboard" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "ExecutiveRead")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <GeneralView />
      </Suspense>
    </PolicyGuard>
  );
}
