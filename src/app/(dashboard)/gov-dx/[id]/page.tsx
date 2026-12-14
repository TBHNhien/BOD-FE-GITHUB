import { Suspense } from "react";
import { ProjectDetailSkeleton, ProjectDetailView } from "@/features/project-base";
import { ProjectScopeProvider } from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

/** Chi tiết 360° dự án Chuyển đổi số; `id` không phải số (VD `first`) thì mở dự án đầu tiên của nhóm. */
export default async function GovDxDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fallback = (
    <PageSkeleton breadcrumb withIcon actions={2}>
      <ProjectDetailSkeleton />
    </PageSkeleton>
  );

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
