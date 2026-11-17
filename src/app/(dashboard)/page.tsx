import { Suspense } from "react";
import { DashboardView } from "@/features/dashboard";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DashboardPage() {
  return (
    <PolicyGuard policies={[buildPolicy("Dashboard", "Read")]}>
      <Suspense fallback={<PageLoading />}>
        <DashboardView />
      </Suspense>
    </PolicyGuard>
  );
}
