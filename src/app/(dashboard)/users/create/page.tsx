import { Suspense } from "react";
import { UserCreateView } from "@/features/users";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function UserCreatePage() {
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("User", "Create")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <UserCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
