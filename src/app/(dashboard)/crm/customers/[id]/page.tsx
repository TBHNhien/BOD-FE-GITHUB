import { Suspense } from "react";
import { CrmCustomer360View, CrmCustomer360Skeleton } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default async function CrmCustomer360Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fallback = <CrmCustomer360Skeleton page />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmCustomer", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmCustomer360View id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
