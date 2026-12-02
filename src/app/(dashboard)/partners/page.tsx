import { Suspense } from "react";
import { PartnerListView } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function PartnersManagePage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <PartnerListView mode="manage" />
      </Suspense>
    </PolicyGuard>
  );
}
