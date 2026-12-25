import { Suspense } from "react";
import {
  DxProvinceConfigPageSkeleton,
  DxProvinceConfigView,
} from "@/features/digital-transform-revenue";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function DigitalTransformationProvincesPage() {
  const fallback = <DxProvinceConfigPageSkeleton />;
  return (
    <PolicyGuard
      policies={[buildPolicy("DigitalTransformationRevenue", "Read")]}
      loadingFallback={fallback}
    >
      <Suspense fallback={fallback}>
        <DxProvinceConfigView />
      </Suspense>
    </PolicyGuard>
  );
}
