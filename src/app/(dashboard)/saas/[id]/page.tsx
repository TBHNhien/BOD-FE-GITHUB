import { Suspense } from "react";
import { SaasDetailView } from "@/features/saas";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface SaasDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function SaasDetailPage({ params }: SaasDetailPageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
