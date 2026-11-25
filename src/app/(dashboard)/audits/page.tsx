import { Suspense } from "react";
import { AuditLogListView } from "@/features/audit-logs";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function AuditsPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("AuditLog", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AuditLogListView />
      </Suspense>
    </PolicyGuard>
  );
}
