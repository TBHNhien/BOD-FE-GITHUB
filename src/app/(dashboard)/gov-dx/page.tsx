import { Suspense } from "react";
import { GovDxPlaceholderView } from "@/features/gov-dx";
import { PageLoading } from "@/shared/components";

export default function GovDxOverviewPage() {
  return (
    <Suspense fallback={<PageLoading variant="cards" withHeader />}>
      <GovDxPlaceholderView section="overview" />
    </Suspense>
  );
}
