import { Suspense } from "react";
import { ProjectDetailSkeleton, ProjectDetailView } from "@/features/project-base";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default async function ProjectDetail360Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fallback = (
    <PageSkeleton breadcrumb withIcon actions={2}>
      <ProjectDetailSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Project", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
