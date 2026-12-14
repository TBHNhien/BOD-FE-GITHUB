import { Suspense } from "react";
import { SaasPortfolioSkeleton, SaasPortfolioView } from "@/features/saas";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function SaasPage() {
  const fallback = (
    <PageSkeleton withIcon actions={1}>
      <SaasPortfolioSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Product", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasPortfolioView />
      </Suspense>
    </PolicyGuard>
  );
}
