import { Suspense } from "react";
import { AiProductUsageDetailView } from "@/features/ai-usage";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface AiProductUsageDetailPageProps {
  params: Promise<{ productId: string }>;
}

export default async function AiProductUsageDetailPage({ params }: AiProductUsageDetailPageProps) {
  const { productId } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("AiAgent", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AiProductUsageDetailView productId={productId} />
      </Suspense>
    </PolicyGuard>
  );
}
