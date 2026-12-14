import { Suspense } from "react";
import { ProjectPortfolioSkeleton, ProjectPortfolioView } from "@/features/project-base";
import { ProjectScopeProvider } from "@/features/projects";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

/** Tổng quan Chuyển Đổi Số Nhà Nước: cùng màn Tổng quan Dự án, đọc nhóm `isDigitalTransformation=true`. */
export default function GovDxOverviewPage() {
  const fallback = (
    <PageSkeleton withIcon actions={3}>
      <ProjectPortfolioSkeleton isDx />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Project", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectScopeProvider scope="digitalTransformation">
          <ProjectPortfolioView />
        </ProjectScopeProvider>
      </Suspense>
    </PolicyGuard>
  );
}
