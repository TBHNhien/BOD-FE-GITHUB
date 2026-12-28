import { Suspense } from "react";
import { AopManagementPageSkeleton, AopManagementView } from "@/features/aop";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
export default function AopPlansPage() {
  const fallback = <AopManagementPageSkeleton />;
  return (
    <PolicyGuard policies={["MonthlyMetric.ReadAll"]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AopManagementView />
      </Suspense>
    </PolicyGuard>
  );
}
