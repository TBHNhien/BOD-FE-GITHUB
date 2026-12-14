import { Suspense } from "react";
import { OrgChartPageSkeleton, OrgChartView } from "@/features/org-chart";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function OrgChartPage() {
  const fallback = <OrgChartPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("OrgUnit", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <OrgChartView />
      </Suspense>
    </PolicyGuard>
  );
}
