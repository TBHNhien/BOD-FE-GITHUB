import { Suspense } from "react";
import { UserGuidePageSkeleton, UserGuideView } from "@/features/user-guide";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function UserGuidePage() {
  const fallback = <UserGuidePageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("CompanyExpense", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <UserGuideView />
      </Suspense>
    </PolicyGuard>
  );
}
