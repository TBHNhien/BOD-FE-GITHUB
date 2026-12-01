import { Suspense } from "react";
import { ProjectPortfolioView } from "@/features/project-base";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ProjectPortfolioPage() {
  const fallback = <PageLoading variant="dashboard" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Project", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProjectPortfolioView />
      </Suspense>
    </PolicyGuard>
  );
}
