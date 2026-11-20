import { Suspense } from "react";
import { IndustryListView } from "@/features/industries";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function IndustriesPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Industry", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <IndustryListView />
      </Suspense>
    </PolicyGuard>
  );
}
