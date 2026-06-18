"use client";

import { getProductListSlug } from "@/actions/product";
import { getListPromotions } from "@/actions/promotion";
import SpinLoader from "@/components/loading/SpinLoader";
import ProductCard from "@/components/products/ProductCard";
import PromotionSection from "@/components/promotion/PromotionSection";
import WhyChoosePinky from "@/components/whyChoose/WhyChoosePinky";
import { ProductInterface } from "@/interface/product";
import { PromotionInterface } from "@/interface/promotion";
import { useCallback, useEffect, useRef, useState } from "react";
import Banner from "./components/Banner";
import { getBanners } from "@/actions/common";
import { BannerInterface } from "@/interface/banner";
import { getApprovedBanners } from "@/lib/banner";
import BackToTop from "@/components/common/BackToTop";
import AffiliateSwitcher from "@/components/common/AffiliateSwitcher";

export default function HomePage() {
  const [promotions, setPromotions] = useState<PromotionInterface[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [total, setTotal] = useState(undefined);
  const [banners, setBanners] = useState<BannerInterface[]>([]);
  const [bannerLoading, setBannerLoading] = useState(true);

  const [loadingPromotions, setLoadingPromotions] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  const [hasTriggeredEgg, setHasTriggeredEgg] = useState(false);
  const [categorySlug, setCategorySlug] = useState<string>('');

  const sectionRef = useRef<HTMLElement | null>(null);

  const fetchProducts = useCallback(async (category?: string) => {
    setLoadingProducts(true);
    try {
      const normalizedCategory = category?.trim();
      const res = normalizedCategory
        ? await getProductListSlug(1, 12, normalizedCategory)
        : await getProductListSlug(1, 12);

      const totalItems = res?.data?.total ?? 0;
      setTotal(totalItems);
      setProducts(res?.data?.items ?? []);
    } catch (error) {
      console.error("Fetch egg products failed:", error);
    } finally {
      setLoadingProducts(false);
    }
  }, []);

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
    const fetchBanners = async () => {
      try {
        const res = await getBanners();
        const approvedBanners = getApprovedBanners(res?.data?.items ?? []);
        setBanners(approvedBanners);
      } catch (error) {
        console.log(error);
      } finally {
        setBannerLoading(false);
      }
    };

    fetchBanners();
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || hasTriggeredEgg) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasTriggeredEgg(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: "300px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasTriggeredEgg]);

  useEffect(() => {
    if (!hasTriggeredEgg) return;
    fetchProducts(categorySlug);
  }, [hasTriggeredEgg, categorySlug, fetchProducts]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    if (loadingPromotions) {
      timer = setTimeout(() => setShowLoader(true), 250);
    } else {
      setShowLoader(false);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [loadingPromotions]);

  return (
    <>
      <main className="w-full bg-[#FFF8F5] min-h-screen">
        <section id="banner">
          <Banner data={banners} loading={bannerLoading}/>
        </section>
        <div className="flex flex-col gap-4 md:gap-6 pt-2 md:pt-6">
          <div className="container-page flex flex-col gap-6">
            {/* {promotions.length > 0 && (
              <section className="flex flex-col gap-8" id={`promotion-campaign`}>
                {promotions.length > 0 &&
                  promotions.map((promotion) => (
                    <PromotionSection
                      key={promotion.id}
                      promotion={promotion}
                    />
                ))}
              </section>
            )} */}
            <section
              id="product-egg"
              ref={sectionRef}
            >
              <ProductCard
                title="Egg Gallery"
                showTag
                totalProduct={total}
                skeleton={12}
                showSeeMore={false}
                isDirect
                isLoading={loadingProducts || !hasTriggeredEgg}
                data={products}
                selectedCategorySlug={categorySlug}
                onChangeCategory={setCategorySlug}
              />
            </section>

          </div>
          <section
            id="why-choose-pinky-egg"
          >
            <WhyChoosePinky />
          </section>
        </div>
      </main>

      <SpinLoader visible={showLoader} text="Mebifarm" />
      <BackToTop />
      <AffiliateSwitcher />
    </>
  );
}