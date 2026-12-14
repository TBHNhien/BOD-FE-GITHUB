import { Suspense } from "react";
import { AuditLogListPageSkeleton, AuditLogListView } from "@/features/audit-logs";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function AuditsPage() {
  const fallback = <AuditLogListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("AuditLog", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AuditLogListView />
      </Suspense>
    </PolicyGuard>
  );
}
