import { Suspense } from "react";
import { RoleListView } from "@/features/roles";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function RolesPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Role", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <RoleListView />
      </Suspense>
    </PolicyGuard>
  );
}
