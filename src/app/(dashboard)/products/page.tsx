import { Suspense } from "react";
import { ProductListView } from "@/features/products";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

export default function ProductsPage() {
  return (
    <PolicyGuard policies={[buildPolicy("Product", "ReadAll")]}>
      <Suspense fallback={<PageLoading />}>
        <ProductListView />
      </Suspense>
    </PolicyGuard>
  );
}
