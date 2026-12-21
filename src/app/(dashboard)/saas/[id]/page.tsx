import { Suspense } from "react";
import { SaasDetailPageSkeleton, SaasDetailView } from "@/features/saas";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

interface SaasDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function SaasDetailPage({ params }: SaasDetailPageProps) {
  const { id } = await params;
  const fallback = <SaasDetailPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
