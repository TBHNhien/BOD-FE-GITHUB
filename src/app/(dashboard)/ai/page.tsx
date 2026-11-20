import { Suspense } from "react";
import { AiOverviewView } from "@/features/ai-usage";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function AiOverviewPage() {
  const fallback = <PageLoading variant="dashboard" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("AiAgent", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AiOverviewView />
      </Suspense>
    </PolicyGuard>
  );
}
