import { Suspense } from "react";
import { PartnerDetailView } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface PartnerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PartnerDetailPage({ params }: PartnerDetailPageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <PartnerDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
