import { Suspense } from "react";
import { AccountingDocumentListView } from "@/features/accounting-documents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function AccountingDocumentsPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard
      policies={[buildPolicy("AccountingDocument", "ReadAll")]}
      loadingFallback={fallback}
    >
      <Suspense fallback={fallback}>
        <AccountingDocumentListView />
      </Suspense>
    </PolicyGuard>
  );
}
