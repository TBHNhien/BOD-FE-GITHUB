import { Suspense } from "react";
import { GovDxOverviewView } from "@/features/gov-dx";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function GovDxOverviewPage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard
      policies={[buildPolicy("DigitalTransformationRevenue", "Read")]}
      loadingFallback={fallback}
    >
      <Suspense fallback={fallback}>
        <GovDxOverviewView />
      </Suspense>
    </PolicyGuard>
  );
}
