import { Suspense } from "react";
import { CrmCustomerCreateView, CrmCustomerCreateSkeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function CrmCustomerCreatePage() {
  return (
    <PolicyGuard
      policies={[buildPolicy("CrmCustomer", "Create")]}
      loadingFallback={<CrmCustomerCreateSkeleton />}
    >
      <Suspense fallback={<CrmCustomerCreateSkeleton />}>
        <CrmCustomerCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
