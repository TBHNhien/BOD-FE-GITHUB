import { Suspense } from "react";
import { UserDetailView, UserFormPageSkeleton } from "@/features/users";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

interface UserDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserDetailPage({ params }: UserDetailPageProps) {
  const { id } = await params;
  const fallback = <UserFormPageSkeleton />;

  return (
    <PolicyGuard
      policies={[buildPolicy("User", "Read"), buildPolicy("User", "Update")]}
      loadingFallback={fallback}
    >
      <Suspense fallback={fallback}>
        <UserDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
