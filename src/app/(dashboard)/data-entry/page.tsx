import { Suspense } from "react";
import { DataEntryView } from "@/features/data-entry";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DataEntryPage() {
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard
      policies={[
        buildPolicy("MonthlyMetric", "ReadAll"),
        buildPolicy("PlannedExpense", "ReadAll"),
        buildPolicy("PaymentMilestone", "ReadAll"),
        buildPolicy("SaasSubscription", "ReadAll"),
        // Đường lùi khi BE chưa triển khai các quyền nhập liệu mới.
        buildPolicy("CompanyExpense", "ReadAll"),
      ]}
      loadingFallback={fallback}
    >
      <Suspense fallback={fallback}>
        <DataEntryView />
      </Suspense>
    </PolicyGuard>
  );
}
