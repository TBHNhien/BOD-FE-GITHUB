import { Suspense } from "react";
import { BodSalesAiView } from "@/features/documents";
import { PageLoading } from "@/shared/components";

export default function DocumentsAiPage() {
  return (
    <Suspense fallback={<PageLoading variant="cards" withHeader />}>
      <BodSalesAiView />
    </Suspense>
  );
}
