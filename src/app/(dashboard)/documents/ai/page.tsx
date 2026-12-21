import { Suspense } from "react";
import { BodSalesAiView, AiChatSkeleton } from "@/features/documents";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DocumentsAiPage() {
  return (
    <PolicyGuard policies={[buildPolicy("Ai", "Chat")]}>
      <Suspense
        fallback={
          <PageSkeleton withIcon actions={2}>
            <AiChatSkeleton />
          </PageSkeleton>
        }
      >
        <BodSalesAiView />
      </Suspense>
    </PolicyGuard>
  );
}
