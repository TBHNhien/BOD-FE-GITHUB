import { Suspense } from "react";
import { ProjectPortfolioSkeleton, ProjectPortfolioView } from "@/features/project-base";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageSkeleton } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ProjectPortfolioPage() {
  const fallback = (
    <PageSkeleton withIcon actions={2}>
      <ProjectPortfolioSkeleton />
    </PageSkeleton>
  );

  return (
    <PolicyGuard policies={[buildPolicy("Project", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectPortfolioView />
      </Suspense>
    </PolicyGuard>
  );
}
