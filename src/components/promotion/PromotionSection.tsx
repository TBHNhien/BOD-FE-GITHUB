"use client";

import { useEffect, useRef, useState } from "react";
import { getProductListSlug } from "@/actions/product";
import ProductCard from "@/components/products/ProductCard";
import ProductAffiliateCard from "@/components/products/ProductAffiliateCard";
import { ProductInterface } from "@/interface/product";
import { PromotionInterface } from "@/interface/promotion";

interface Props {
  promotion: PromotionInterface;
  isAffiliate?: boolean;
  collaboratorCode?: string;
}

export default function PromotionSection({
  promotion,
  isAffiliate = false,
  collaboratorCode,
}: Props) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || hasFetched) return;

    const fetchProducts = async () => {
      try {
        const res = await getProductListSlug(1, 4, undefined, promotion.slug);
        setProducts(res?.data?.items ?? []);
      } catch (error) {
        console.error(`Fetch products failed for promotion: ${promotion.slug}`, error);
      } finally {
        setLoading(false);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasFetched) {
          setHasFetched(true);
          setLoading(true);
          fetchProducts();
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: "200px 0px",
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasFetched, promotion.slug]);

  const isSectionLoading = loading || !hasFetched;

  return (
    <div ref={sectionRef}>
      {isAffiliate ? (
        <ProductAffiliateCard 
          title={promotion.name}
          isDirectList
          data={products}
          promotionSlug={promotion.slug}
          isLoading={isSectionLoading}
          codeCollaborator={collaboratorCode}
        />
      ) : (
        <ProductCard
          title={promotion.name}
          skeleton={4}
          isDirectList
          promotionSlug={promotion.slug}
          data={products}
          isLoading={isSectionLoading}
        />
      )}
    </div>
  );
}