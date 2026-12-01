import { Suspense } from "react";
import { CompanyExpenseListView } from "@/features/company-expenses";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function CompanyExpensesPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CompanyExpense", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CompanyExpenseListView />
      </Suspense>
    </PolicyGuard>
  );
}
