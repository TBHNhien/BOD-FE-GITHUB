import { Suspense } from "react";
import { CrmCustomer360View } from "@/features/crm-demo";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface CrmCustomer360PageProps {
  params: Promise<{ id: string }>;
}

export default async function CrmCustomer360Page({ params }: CrmCustomer360PageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmCustomer360View id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
