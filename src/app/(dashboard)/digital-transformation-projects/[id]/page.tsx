import { Suspense } from "react";
import {
  ProjectDetailPageSkeleton,
  ProjectDetailView,
  ProjectScopeProvider,
} from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

interface DigitalTransformationProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function DigitalTransformationProjectDetailPage({
  params,
}: DigitalTransformationProjectDetailPageProps) {
  const { id } = await params;
  const fallback = <ProjectDetailPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Project", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectScopeProvider scope="digitalTransformation">
          <ProjectDetailView id={id} />
        </ProjectScopeProvider>
      </Suspense>
    </PolicyGuard>
  );
}
