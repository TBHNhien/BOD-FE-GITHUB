import { Suspense } from "react";
import { ResourceRoleListPageSkeleton, ResourceRoleListView } from "@/features/resource-roles";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function ResourceRolesPage() {
  const fallback = <ResourceRoleListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("ResourceRole", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ResourceRoleListView />
      </Suspense>
    </PolicyGuard>
  );
}
