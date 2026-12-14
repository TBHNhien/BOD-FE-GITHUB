import { Suspense } from "react";
import {
  CrmClosedWonListView,
  CrmClosedWonListSkeleton,
  CrmPageShellSkeleton,
} from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmListPage() {
  const fallback = (
    <CrmPageShellSkeleton withIcon>
      <CrmClosedWonListSkeleton />
    </CrmPageShellSkeleton>
  );
  return (
    <PolicyGuard policies={[buildPolicy("CrmOpportunity", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmClosedWonListView mode="view" />
      </Suspense>
    </PolicyGuard>
  );
}
