import { Suspense } from "react";
import { CrmCustomerListView } from "@/features/crm-demo";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmCustomerListPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmCustomerListView />
      </Suspense>
    </PolicyGuard>
  );
}
