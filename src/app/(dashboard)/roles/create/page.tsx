import { Suspense } from "react";
import { RoleCreateView } from "@/features/roles";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function RoleCreatePage() {
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Role", "Create")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <RoleCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
