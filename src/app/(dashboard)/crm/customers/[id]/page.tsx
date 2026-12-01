import { Suspense } from "react";
import { CrmCustomer360View } from "@/features/crm";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default async function CrmCustomer360Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CrmCustomer", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmCustomer360View id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
