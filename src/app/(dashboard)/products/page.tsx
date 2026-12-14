import { Suspense } from "react";
import { ProductListPageSkeleton, ProductListView } from "@/features/products";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function ProductsPage() {
  const fallback = <ProductListPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProductListView />
      </Suspense>
    </PolicyGuard>
  );
}
