import { Suspense } from "react";
import { CompanyExpensePageSkeleton } from "@/features/company-expenses";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";
import { CompanyExpensesScreen } from "./_components/CompanyExpensesScreen";

export default function CompanyExpensesPage() {
  const fallback = <CompanyExpensePageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("CompanyExpense", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <CompanyExpensesScreen />
      </Suspense>
    </PolicyGuard>
  );
}
