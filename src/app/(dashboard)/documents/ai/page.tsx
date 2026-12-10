import { Suspense } from "react";
import { BodSalesAiView } from "@/features/documents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DocumentsAiPage() {
  return (
    <PolicyGuard policies={[buildPolicy("Ai", "Chat")]}>
      <Suspense fallback={<PageLoading variant="cards" withHeader />}>
        <BodSalesAiView />
      </Suspense>
    </PolicyGuard>
  );
}
