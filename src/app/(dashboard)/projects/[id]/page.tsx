import { Suspense } from "react";
import { ProjectDetailPageSkeleton, ProjectDetailView } from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const fallback = <ProjectDetailPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Project", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
