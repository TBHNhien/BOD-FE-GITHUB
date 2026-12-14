import { Suspense } from "react";
import { RoleDetailView, RoleFormPageSkeleton } from "@/features/roles";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

interface RoleDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function RoleDetailPage({ params }: RoleDetailPageProps) {
  const { id } = await params;
  const fallback = <RoleFormPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Role", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <RoleDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
