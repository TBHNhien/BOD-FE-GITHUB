import { Suspense } from "react";
import { SaasCategoryListView } from "@/features/saas-categories";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function SaasCategoriesPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("SaasCategory", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <SaasCategoryListView />
      </Suspense>
    </PolicyGuard>
  );
}
