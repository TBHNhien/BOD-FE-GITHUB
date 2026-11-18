import { Suspense } from "react";
import { AiAgentListView } from "@/features/ai-agents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function AiAgentsPage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("AiAgent", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AiAgentListView />
      </Suspense>
    </PolicyGuard>
  );
}
