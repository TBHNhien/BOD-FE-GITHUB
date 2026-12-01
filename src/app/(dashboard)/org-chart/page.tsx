import { Suspense } from "react";
import { OrgChartView } from "@/features/org-chart";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function OrgChartPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  // shortcut: BE chưa có policy cho Tổ chức — tạm gate theo User.ReadAll, đổi khi BE có policy riêng.
  return (
    <PolicyGuard policies={[buildPolicy("User", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <OrgChartView />
      </Suspense>
    </PolicyGuard>
  );
}
