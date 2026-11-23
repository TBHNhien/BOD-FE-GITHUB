import { Suspense } from "react";
import { UserDetailView } from "@/features/users";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface UserDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserDetailPage({ params }: UserDetailPageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("User", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <UserDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
