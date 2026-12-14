import { Suspense } from "react";
import { UserListPageSkeleton, UserListView } from "@/features/users";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function UsersPage() {
  const fallback = <UserListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("User", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <UserListView />
      </Suspense>
    </PolicyGuard>
  );
}
