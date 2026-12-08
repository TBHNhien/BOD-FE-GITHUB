import { Suspense } from "react";
import { ProjectListView, ProjectScopeProvider } from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function DigitalTransformationProjectsPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Project", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectScopeProvider scope="digitalTransformation">
          <ProjectListView />
        </ProjectScopeProvider>
      </Suspense>
    </PolicyGuard>
  );
}
