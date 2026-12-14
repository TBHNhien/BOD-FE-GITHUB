import { Suspense } from "react";
import { SaasCategoryListPageSkeleton, SaasCategoryListView } from "@/features/saas-categories";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function SaasCategoriesPage() {
  const fallback = <SaasCategoryListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("SaasCategory", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasCategoryListView />
      </Suspense>
    </PolicyGuard>
  );
}
