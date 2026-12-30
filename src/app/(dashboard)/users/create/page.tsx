import { Suspense } from "react";
import { UserCreateView, UserFormPageSkeleton } from "@/features/users";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function UserCreatePage() {
  const fallback = <UserFormPageSkeleton isCreate />;

  return (
    <PolicyGuard policies={[buildPolicy("User", "Create")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <UserCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
