import { Suspense } from "react";
import { SaasPortfolioView } from "@/features/saas";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function SaasPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasPortfolioView />
      </Suspense>
    </PolicyGuard>
  );
}
