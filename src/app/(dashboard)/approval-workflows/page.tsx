import { Suspense } from "react";
import { WorkflowListView } from "@/features/approval-workflows";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ApprovalWorkflowsPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  // shortcut: BE chưa có policy Workflow — tạm gate theo Role.ReadAll, đổi khi BE có policy riêng.
  return (
    <PolicyGuard policies={[buildPolicy("Role", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <WorkflowListView />
      </Suspense>
    </PolicyGuard>
  );
}
