import { Suspense } from "react";
import { DxRevenueListView } from "@/features/digital-transform-revenue";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DigitalTransformationRevenuesPage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard
      policies={[buildPolicy("DigitalTransformationRevenue", "Read")]}
      loadingFallback={fallback}
    >
      <Suspense fallback={fallback}>
        <DxRevenueListView />
      </Suspense>
    </PolicyGuard>
  );
}
