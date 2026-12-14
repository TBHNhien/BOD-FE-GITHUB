import { Suspense } from "react";
import {
  CrmCustomerListView,
  CrmCustomerListSkeleton,
  CrmPageShellSkeleton,
  CrmSettingsSkeleton,
} from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmCustomersPage() {
  const fallback = (
    <CrmPageShellSkeleton actions={2}>
      <CrmSettingsSkeleton>
        <CrmCustomerListSkeleton />
      </CrmSettingsSkeleton>
    </CrmPageShellSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("CrmCustomer", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmCustomerListView />
      </Suspense>
    </PolicyGuard>
  );
}
