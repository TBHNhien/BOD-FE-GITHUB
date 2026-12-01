import { Suspense } from "react";
import { CrmCustomerListView } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmCustomersPage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmCustomer", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmCustomerListView />
      </Suspense>
    </PolicyGuard>
  );
}
