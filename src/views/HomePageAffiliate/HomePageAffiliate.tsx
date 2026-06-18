"use client";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { getProductList } from "@/actions/product";
import { getListPromotions } from "@/actions/promotion";
import SpinLoader from "@/components/loading/SpinLoader";
import ProductAffiliateCard from "@/components/products/ProductAffiliateCard";
import { ProductInterface } from "@/interface/product";
import { PromotionInterface } from "@/interface/promotion";
import { User } from "@/interface/auth";
import { RootState } from "@/redux/store/store";
import Banner from "../HomePage/components/Banner";
import PromotionSection from "@/components/promotion/PromotionSection";
import { BannerInterface } from "@/interface/banner";
import { getBanners } from "@/actions/common";
import { getApprovedBanners } from "@/lib/banner";
import AffiliateSwitcher from "@/components/common/AffiliateSwitcher";

export default function HomePageAffiliate() {
  const user: User = useSelector((state: RootState) => state.auth.user);
  const [promotions, setPromotions] = useState<PromotionInterface[]>([]);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [loadingPromotions, setLoadingPromotions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [banners, setBanners] = useState<BannerInterface[]>([]);
  const [bannerLoading, setBannerLoading] = useState(true);
  const [hasFetchedEgg, setHasFetchedEgg] = useState(false);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [isDelayDone, setIsDelayDone] = useState(false);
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
    if (!element || hasFetchedEgg) 
      return;

    const fetchEggProducts = async () => {
      setLoading(true);
      try {
        const res = await getProductList(1, 12);
        setProducts(res?.data?.items ?? []);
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
    if (categoryId == null) 
      return;

    const fetchProductByCategory = async () => {
      setLoading(true);
      try {
        const res =
          categoryId === 0
            ? await getProductList(1, 12)
            : await getProductList(1, 12, categoryId);

        setProducts(res?.data?.items ?? []);
      } catch (error) {
        console.error("Fetch by category failed:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductByCategory();
  }, [categoryId]);
  const showLoader = !isDelayDone || loadingPromotions;

  return (
    <>
      <main className="w-full min-h-screen bg-[#FFF8F5]">
        <div className="flex flex-col gap-10 py-4">
          <section id="banner">
            <Banner data={banners} loading={bannerLoading}/>
          </section>
          <div className="container-page flex flex-col gap-10 py-4">
            {promotions.map((promotion) => (
              <PromotionSection
                key={promotion.id}
                promotion={promotion}
                isAffiliate
                collaboratorCode={user?.code}
              />
            ))}
            <section id="product-egg" ref={sectionRef}>
              <ProductAffiliateCard
                title="Egg Gallery"
                showTag
                showSeeMore
                isDirect
                isLoading={loading}
                data={products}
                onChangeCategory={setCategoryId}
                codeCollaborator={user?.code}
              />
            </section>

          </div>
        </div>
      </main>
      <SpinLoader visible={showLoader} text="Mebifarm" />
      <AffiliateSwitcher />
    </>
  );
}