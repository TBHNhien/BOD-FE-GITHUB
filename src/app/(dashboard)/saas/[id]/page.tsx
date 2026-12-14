import { Suspense } from "react";
import { SaasDetailSkeleton, SaasDetailView } from "@/features/saas";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface SaasDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function SaasDetailPage({ params }: SaasDetailPageProps) {
  const { id } = await params;
  const fallback = (
    <PageSkeleton breadcrumb withIcon actions={2}>
      <SaasDetailSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Product", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
