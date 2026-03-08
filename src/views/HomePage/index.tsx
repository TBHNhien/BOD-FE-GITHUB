"use client";

import Banner from "./components/Banner";
import ProductCard from "@/components/products/ProductCard";
import WhyChoosePinky from "@/components/whyChoose/WhyChoosePinky";
import { Products, ProductsCate } from "@/constants/data";

export default function HomePage() {
  return (
    <main className="w-full bg-[#FFF8F5] min-h-screen">
      <div className="flex flex-col gap-10 py-4">
        <section id="banner">
          <Banner />
        </section>

        <div className="container-page flex flex-col gap-10 py-4">
          <section id="product-eggs">
            <ProductCard 
              title="Campaign" 
              isDirectList 
              data={Products}
            />
          </section>

          <section id="product">
            <ProductCard
              title="Egg Gallery"
              showTag
              showSeeMore
              data={ProductsCate}
            />
          </section>

          <section id="why-choose-pinky-egg">
            <WhyChoosePinky />
          </section>
        </div>
      </div>
    </main>
  );
}