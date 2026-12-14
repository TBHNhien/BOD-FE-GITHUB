import {
  ProjectCreatePageSkeleton,
  ProjectCreateView,
  ProjectScopeProvider,
} from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function DigitalTransformationProjectCreatePage() {
  return (
    <PolicyGuard
      policies={[buildPolicy("Project", "Create")]}
      loadingFallback={<ProjectCreatePageSkeleton />}
    >
      <ProjectScopeProvider scope="digitalTransformation">
        <ProjectCreateView />
      </ProjectScopeProvider>
    </PolicyGuard>
  );
}
