import { Suspense } from "react";
import { PartnerListView } from "@/features/partners";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function PartnersPage() {
  return (
    <PolicyGuard policies={[buildPolicy("Partner", "ReadAll")]}>
      <Suspense fallback={<PageLoading />}>
        <PartnerListView />
      </Suspense>
    </PolicyGuard>
  );
}
