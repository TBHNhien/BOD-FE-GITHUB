import { Suspense } from "react";
import { DocumentsPlaceholderView, DocumentsOverviewSkeleton } from "@/features/documents";
import { PageSkeleton } from "@/shared/components";

export default function DocumentsOverviewPage() {
  return (
    <Suspense
      fallback={
        <PageSkeleton withIcon actions={1}>
          <DocumentsOverviewSkeleton />
        </PageSkeleton>
      }
    >
      <DocumentsPlaceholderView section="overview" />
    </Suspense>
  );
}
