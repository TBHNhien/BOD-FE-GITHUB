import { Suspense } from "react";
import { IndustryListPageSkeleton, IndustryListView } from "@/features/industries";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function IndustriesPage() {
  const fallback = <IndustryListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Industry", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <IndustryListView />
      </Suspense>
    </PolicyGuard>
  );
}
