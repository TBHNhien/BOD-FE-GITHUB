import { Suspense } from "react";
import { DocumentManagementPageSkeleton, DocumentManagementView } from "@/features/documents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function DocumentLibraryPage() {
  const fallback = <DocumentManagementPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("DocumentFolder", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <DocumentManagementView />
      </Suspense>
    </PolicyGuard>
  );
}
