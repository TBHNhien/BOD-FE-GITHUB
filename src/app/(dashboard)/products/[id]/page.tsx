import { Suspense } from "react";
import { ProductDetailView } from "@/features/products";
import { PolicyGuard } from "@/shared/auth/PolicyGuard";
import { PageLoading } from "@/shared/components";
import { buildPolicy } from "@/shared/config/policies";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const fallback = <PageLoading variant="detail" withHeader />;

  return (
    <PolicyGuard policies={[buildPolicy("Product", "Read")]} loadingFallback={fallback}>
      <Suspense fallback={fallback}>
        <ProductDetailView id={id} />
      </Suspense>
    </PolicyGuard>
  );
}
