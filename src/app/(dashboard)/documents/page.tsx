import { Suspense } from "react";
import { DocumentsPlaceholderView } from "@/features/documents";
import { PageLoading } from "@/shared/components";

export default function DocumentsOverviewPage() {
  return (
    <Suspense fallback={<PageLoading variant="cards" withHeader />}>
      <DocumentsPlaceholderView section="overview" />
    </Suspense>
  );
}
