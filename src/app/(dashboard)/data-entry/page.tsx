import { Suspense } from "react";
import { DataEntryPageSkeleton, DataEntryView } from "@/features/data-entry";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function DataEntryPage() {
  const fallback = <DataEntryPageSkeleton />;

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
