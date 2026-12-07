import { Suspense } from "react";
import { GovDxOverviewView } from "@/features/gov-dx";
import { PageLoading } from "@/shared/components";

export default function GovDxOverviewPage() {
  return (
    <Suspense fallback={<PageLoading variant="cards" withHeader />}>
      <GovDxOverviewView />
    </Suspense>
  );
}
