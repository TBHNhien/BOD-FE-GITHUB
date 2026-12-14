import { Suspense } from "react";
import {
  AccountingDocumentListPageSkeleton,
  AccountingDocumentListView,
} from "@/features/accounting-documents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function AccountingDocumentsPage() {
  const fallback = <AccountingDocumentListPageSkeleton />;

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
