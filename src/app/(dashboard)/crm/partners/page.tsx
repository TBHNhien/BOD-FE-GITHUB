import { Suspense } from "react";
import { PartnerSectionTabs } from "@/features/crm";
import { PartnerListView } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmPartnersPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <PartnerListView mode="view" topSlot={<PartnerSectionTabs />} />
      </Suspense>
    </PolicyGuard>
  );
}
