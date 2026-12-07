import { Suspense } from "react";
import { GovDxDetailView } from "@/features/gov-dx";
import { PageLoading } from "@/shared/components";

interface GovDxDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function GovDxDetailPage({ params }: GovDxDetailPageProps) {
  const { id } = await params;

  return (
    <Suspense fallback={<PageLoading variant="cards" withHeader />}>
      <GovDxDetailView provinceId={id} />
    </Suspense>
  );
}
