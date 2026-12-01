import { Suspense } from "react";
import { ProjectDetailView } from "@/features/project-base";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default async function ProjectDetail360Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fallback = <PageLoading variant="dashboard" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Project", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
