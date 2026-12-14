import { Suspense } from "react";
import { DocumentsPlaceholderView, DocumentsOverviewSkeleton } from "@/features/documents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DocumentsOverviewPage() {
  return (
    <PolicyGuard policies={[buildPolicy("Document", "ReadAll")]}>
      <Suspense
        fallback={
          <PageSkeleton withIcon actions={1}>
            <DocumentsOverviewSkeleton />
          </PageSkeleton>
        }
      >
        <DocumentsPlaceholderView section="overview" />
      </Suspense>
    </PolicyGuard>
  );
}
