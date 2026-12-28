import { Suspense } from "react";
import { AopPageSkeleton, AopView } from "@/features/aop";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
export default async function AopPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const params = await searchParams;
  const fallback = <AopPageSkeleton view={params.view === "month" ? "month" : "year"} />;
  return (
    <PolicyGuard policies={["Dashboard.ExecutiveRead"]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <AopView />
      </Suspense>
    </PolicyGuard>
  );
}
