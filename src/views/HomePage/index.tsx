"use client";

import { useEffect, useRef, useState } from "react";
import { getListPromotions } from "@/actions/promotion";
import { getProductList } from "@/actions/product";
import SpinLoader from "@/components/loading/SpinLoader";
import ProductCard from "@/components/products/ProductCard";
import WhyChoosePinky from "@/components/whyChoose/WhyChoosePinky";
import { ProductInterface } from "@/interface/product";
import { PromotionInterface } from "@/interface/promotion";
import Banner from "./components/Banner";
import PromotionSection from "@/components/promotion/PromotionSection";

export default function HomePage() {
  const [promotions, setPromotions] = useState<PromotionInterface[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [loadingPromotions, setLoadingPromotions] = useState(false);
  const [loading, setLoading] = useState(false);

  const [isDelayDone, setIsDelayDone] = useState(false);
  const [hasFetchedEgg, setHasFetchedEgg] = useState(false);
  const [categoryId, setCategoryId] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const fetchPromotions = async () => {
      setLoadingPromotions(true);
      try {
        const res = await getListPromotions(1, 3);
        setPromotions(res?.data?.items ?? []);
      } catch (error) {
        console.error("Fetch promotions failed:", error);
      } finally {
        setLoadingPromotions(false);
      }
    };

    fetchPromotions();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDelayDone(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || hasFetchedEgg) return;

    const fetchEggProducts = async () => {
      setLoading(true);
      try {
        const res = await getProductList(1, 12);
        const items = res?.data?.items ?? [];
        const totalItems = res?.data?.total ?? 0;
        setProducts(items);
        setHasMore(totalItems >= 12);
      } catch (error) {
        console.error("Fetch egg products failed:", error);
      } finally {
        setLoading(false);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasFetchedEgg) {
          setHasFetchedEgg(true);
          fetchEggProducts();
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasFetchedEgg]);

  useEffect(() => {
    if (categoryId == null) return;

    const fetchProductByCategory = async () => {
      setLoading(true);
      try {
        const res =
          categoryId === 0
            ? await getProductList(1, 12)
            : await getProductList(1, 12, categoryId);

        const items = res?.data?.items ?? [];
        const totalItems = res?.data?.total ?? 0;
        setProducts(items);
        setHasMore(totalItems >= 12);
      } catch (error) {
        console.error("Fetch egg products by category failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductByCategory();
  }, [categoryId]);

  const showLoader = !isDelayDone || loadingPromotions;

  return (
    <>
      <main className="w-full bg-[#FFF8F5] min-h-screen">
        <section id="banner">
          <Banner />
        </section>
        <div className="flex flex-col gap-10 pt-2 md:pt-6">
          <div className="container-page flex flex-col gap-10">
            {promotions.map((promotion) => (
              <PromotionSection
                key={promotion.id}
                promotion={promotion}
              />
            ))}

            <section id="product-egg" ref={sectionRef}>
              <ProductCard
                title="Egg Gallery"
                showTag
                showSeeMore
                isDirect
                isLoading={loading}
                data={products}
                onChangeCategory={setCategoryId}
                hasMore={hasMore}
              />
            </section>

            <section id="why-choose-pinky-egg">
              <WhyChoosePinky />
            </section>
          </div>
        </div>
      </main>

      <SpinLoader visible={showLoader} text="Mebifarm" />
    </>
  );
}