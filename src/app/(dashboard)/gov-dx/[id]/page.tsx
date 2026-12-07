import { Suspense } from "react";
import { GovDxDetailView } from "@/features/gov-dx";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface GovDxDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function GovDxDetailPage({ params }: GovDxDetailPageProps) {
  const { id } = await params;

  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard
      policies={[buildPolicy("DigitalTransformationRevenue", "Read")]}
      loadingFallback={fallback}
    >
      <Suspense fallback={fallback}>
        <GovDxDetailView provinceId={id} />
      </Suspense>
    </PolicyGuard>
  );
}
