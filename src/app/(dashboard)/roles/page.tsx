import { Suspense } from "react";
import { RoleListPageSkeleton, RoleListView } from "@/features/roles";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function RolesPage() {
  const fallback = <RoleListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Role", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <RoleListView />
      </Suspense>
    </PolicyGuard>
  );
}
