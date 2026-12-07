import { Suspense } from "react";
import { ProjectRevenueCostView } from "@/features/data-entry";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ProjectRevenueCostsPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("MonthlyMetric", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectRevenueCostView />
      </Suspense>
    </PolicyGuard>
  );
}
