import { Suspense } from "react";
import { ProductCreateView } from "@/features/products";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ProductCreatePage() {
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "Create")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProductCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
