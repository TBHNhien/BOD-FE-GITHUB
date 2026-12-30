import { Suspense } from "react";
import { SaasCategoryListPageSkeleton, SaasCategoryListView } from "@/features/saas-categories";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { writePolicies } from "@/shared/config/policies";

export default function SaasCategoriesPage() {
  const fallback = <SaasCategoryListPageSkeleton />;

  return (
    <PolicyGuard policies={writePolicies("SaasCategory")} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasCategoryListView />
      </Suspense>
    </PolicyGuard>
  );
}
