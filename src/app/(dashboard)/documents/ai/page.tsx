import { Suspense } from "react";
import { AiChatPageSkeleton, BodSalesAiView } from "@/features/documents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function DocumentsAiPage() {
  return (
    <PolicyGuard policies={[buildPolicy("Ai", "Chat")]}>
      <Suspense fallback={<AiChatPageSkeleton />}>
        <BodSalesAiView />
      </Suspense>
    </PolicyGuard>
  );
}
