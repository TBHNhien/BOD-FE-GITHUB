import { Suspense } from "react";
import { HomeRedirect } from "@/app/_components/HomeRedirect";
import { DashboardView, ExecutiveDashboardSkeleton } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DashboardPage() {
  const fallback = (
    <PageSkeleton withIcon actions={1}>
      <ExecutiveDashboardSkeleton />
    </PageSkeleton>
  );

  return (
    <HomeRedirect fallback={fallback}>
      <PolicyGuard
        policies={[buildPolicy("Dashboard", "ExecutiveRead")]}
        loadingFallback={fallback}
      >
        <Suspense fallback={fallback}>
          <DashboardView />
        </Suspense>
      </PolicyGuard>
    </HomeRedirect>
  );
}
