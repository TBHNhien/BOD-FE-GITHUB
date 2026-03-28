"use client";

import { getProductList } from "@/actions/product";
import SpinLoader from "@/components/loading/SpinLoader";
import ProductAffiliateCard from "@/components/products/ProductAffiliateCard";
import { ProductInterface } from "@/interface/product";
import { useEffect, useRef, useState } from "react";
import Banner from "../HomePage/components/Banner";
import { User } from "@/interface/auth";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

export default function HomePageAffiliate() {
  const user: User = useSelector((state: RootState) => state.auth.user);
  const [products, setProducts] = useState<ProductInterface[] | undefined>([]);
  const [productsCampaign, setProductCampaign] = useState<ProductInterface[] | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [isDelayDone, setIsDelayDone] = useState(false);
  const [loadingCampaign, setLoadingCampaign] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const [categoryId, setCategoryId] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const fetchCampaignProducts = async () => {
      setLoadingCampaign(true);
      try {
        const res = await getProductList(1, 8);
        setProductCampaign(res.data.items);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingCampaign(false);
      }
    };
    fetchCampaignProducts();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (entry.isIntersecting && !hasFetched) {
          setHasFetched(true);
          setLoading(true);

          try {
            const res = await getProductList(1, 12);
            setProducts(res.data.items);
          } catch (error) {
            console.error(error);
          } finally {
            setLoading(false);
          }

          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasFetched]);

  useEffect(() => {
    if (categoryId === null || categoryId === undefined) return;

    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res =
          categoryId === 0
            ? await getProductList(1, 12)
            : await getProductList(1, 12, categoryId);

        setProducts(res.data.items);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [categoryId]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDelayDone(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);
  const isDataReady = productsCampaign && productsCampaign.length > 0;
  const showLoader = !isDelayDone || !isDataReady;

  return (
    <>
      <main className="w-full bg-[#FFF8F5] min-h-screen">
        <div className="flex flex-col gap-10 py-4">
          <section id="banner">
            <Banner />
          </section>

          <div className="container-page flex flex-col gap-10 py-4">
            <section id="product-campaign">
              <ProductAffiliateCard
                title="Campaign"
                isDirectList
                data={productsCampaign}
                isLoading={loadingCampaign}
                codeCollaborator={user?.code}
              />
            </section>

            <section id="product-egg" ref={sectionRef}>
              <ProductAffiliateCard
                title="Egg Gallery"
                showTag
                codeCollaborator={user?.code}
                showSeeMore
                isDirect
                isLoading={loading}
                data={products}
                onChangeCategory={setCategoryId}
              />
            </section>
          </div>
        </div>
      </main>
      <SpinLoader visible={showLoader} text="Mebifarm" />
    </>
  );
}