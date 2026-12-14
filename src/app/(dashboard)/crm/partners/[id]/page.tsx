import { Suspense } from "react";
import { PartnerDetailView, PartnerDetailPageSkeleton } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default async function CrmPartnerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fallback = <PartnerDetailPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Partner", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <PartnerDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
