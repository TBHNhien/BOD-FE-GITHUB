import { Suspense } from "react";
import { PartnerListView, PartnerListSkeleton } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmPartnersPage() {
  const fallback = (
    <PageSkeleton withIcon>
      <PartnerListSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <PartnerListView />
      </Suspense>
    </PolicyGuard>
  );
}
