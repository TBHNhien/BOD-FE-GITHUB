import { Suspense } from "react";
import { ProductListView } from "@/features/products";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ProductsPage() {
  const fallback = <PageLoading variant="cards" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "ReadAll")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProductListView />
      </Suspense>
    </PolicyGuard>
  );
}
