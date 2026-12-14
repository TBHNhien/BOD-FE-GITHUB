import { Suspense } from "react";
import { RoleCreateView, RoleFormPageSkeleton } from "@/features/roles";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function RoleCreatePage() {
  const fallback = <RoleFormPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Role", "Create")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <RoleCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
