import { Suspense } from "react";
import { RoleDetailView } from "@/features/roles";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface RoleDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function RoleDetailPage({ params }: RoleDetailPageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Role", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <RoleDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
