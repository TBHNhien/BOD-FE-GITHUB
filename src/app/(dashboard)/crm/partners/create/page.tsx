import { Suspense } from "react";
import { PartnerCreateView } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmPartnerCreatePage() {
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "Create")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <PartnerCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
