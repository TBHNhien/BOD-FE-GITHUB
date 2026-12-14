import { Suspense } from "react";
import { ProjectListPageSkeleton, ProjectListView } from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function ProjectsPage() {
  const fallback = <ProjectListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Project", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectListView />
      </Suspense>
    </PolicyGuard>
  );
}
