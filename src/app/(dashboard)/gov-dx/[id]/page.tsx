import { Suspense } from "react";
import { GovDxPlaceholderView } from "@/features/gov-dx";
import { PageLoading } from "@/shared/components";

export default function GovDxDetailPage() {
  return (
    <Suspense fallback={<PageLoading variant="cards" withHeader />}>
      <GovDxPlaceholderView section="detail" />
    </Suspense>
  );
}
