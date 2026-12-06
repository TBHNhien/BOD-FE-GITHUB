import { Suspense } from "react";
import { UserGuideView } from "@/features/user-guide";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function UserGuidePage() {
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CompanyExpense", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <UserGuideView />
      </Suspense>
    </PolicyGuard>
  );
}
