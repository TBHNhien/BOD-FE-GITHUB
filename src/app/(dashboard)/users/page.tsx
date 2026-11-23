import { Suspense } from "react";
import { UserListView } from "@/features/users";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function UsersPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("User", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <UserListView />
      </Suspense>
    </PolicyGuard>
  );
}
