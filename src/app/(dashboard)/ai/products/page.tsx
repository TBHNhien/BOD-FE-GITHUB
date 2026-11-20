import { Suspense } from "react";
import { AiProductUsageListView } from "@/features/ai-usage";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function AiProductUsagePage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("AiAgent", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AiProductUsageListView />
      </Suspense>
    </PolicyGuard>
  );
}
