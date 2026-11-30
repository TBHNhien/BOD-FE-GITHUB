import { Suspense } from "react";
import { PartnerDetailView } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface CrmPartnerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CrmPartnerDetailPage({ params }: CrmPartnerDetailPageProps) {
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
