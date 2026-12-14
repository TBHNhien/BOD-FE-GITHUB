import { Suspense } from "react";
import {
  ProjectListPageSkeleton,
  ProjectListView,
  ProjectScopeProvider,
} from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function DigitalTransformationProjectsPage() {
  const fallback = <ProjectListPageSkeleton />;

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
