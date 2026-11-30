import { Suspense } from "react";
import { CrmLeadDetailView } from "@/features/crm-demo";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface CrmLeadDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CrmLeadDetailPage({ params }: CrmLeadDetailPageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CrmLeadDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
