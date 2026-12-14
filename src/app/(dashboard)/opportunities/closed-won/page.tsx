import { Suspense } from "react";
import {
  CrmClosedWonListView,
  CrmClosedWonListSkeleton,
  CrmSettingsSkeleton,
} from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function WonManagePage() {
  const fallback = (
    <PageSkeleton>
      <CrmSettingsSkeleton>
        <CrmClosedWonListSkeleton />
      </CrmSettingsSkeleton>
    </PageSkeleton>
  );
  return (
    <PolicyGuard policies={[buildPolicy("CrmOpportunity", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmClosedWonListView mode="manage" />
      </Suspense>
    </PolicyGuard>
  );
}
