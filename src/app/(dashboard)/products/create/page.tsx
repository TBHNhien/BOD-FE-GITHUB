import { Suspense } from "react";
import { ProductCreateView, ProductFormPageSkeleton } from "@/features/products";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { buildPolicy } from "@/shared/config/policies";

export default function ProductCreatePage() {
  const fallback = <ProductFormPageSkeleton />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "Create")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProductCreateView />
      </Suspense>
    </PolicyGuard>
  );
}
