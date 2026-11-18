import { Suspense } from "react";
import { ProjectListView } from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ProjectsPage() {
  const fallback = <PageLoading variant="table" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Project", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectListView />
      </Suspense>
    </PolicyGuard>
  );
}
