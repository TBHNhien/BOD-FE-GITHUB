import { ProjectCreatePageSkeleton, ProjectCreateView } from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function ProjectCreatePage() {
  return (
    <PolicyGuard
      policies={[buildPolicy("Project", "Create")]}
      loadingFallback={<ProjectCreatePageSkeleton />}
    >
      <ProjectCreateView />
    </PolicyGuard>
  );
}
