import { Suspense } from "react";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";
import { CompanyExpensesScreen } from "./_components/CompanyExpensesScreen";

export default function CompanyExpensesPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("CompanyExpense", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CompanyExpensesScreen />
      </Suspense>
    </PolicyGuard>
  );
}
