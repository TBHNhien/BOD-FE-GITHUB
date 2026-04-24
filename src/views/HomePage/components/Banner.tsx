"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Skeleton } from "@/components/ui/skeleton";
import type { BannerInterface } from "@/interface/banner";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./style.css";

interface Props {
  data: BannerInterface[];
  loading: boolean;
}

function buildData(data: BannerInterface[]) {
  if (data.length <= 1) 
    return data;
  if (data.length >= 4)
    return data;

  return [...data, ...data, ...data];
}

export default function Banner({ data = [], loading }: Props) {
  const banners = buildData(data);
  const hasMultipleSlides = banners.length > 1;
  const isSingle = data.length === 1;
  if (loading) {
    return (
      <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 overflow-hidden py-6 lg:py-4">
        <div className="flex items-center justify-center gap-3 md:gap-[14px] xl:gap-4">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="
                flex items-center justify-center
                h-[220px] w-[86vw]
                md:h-[360px] md:w-[78vw]
                xl:h-[470px] xl:w-[820px]
                xl1300:h-[563px] xl1300:w-[1000px]
              "
            >
              <div
                className={`
                  relative h-full w-full overflow-hidden
                  rounded-[14px] md:rounded-[18px] xl:rounded-[20px] xl1300:rounded-[8px]
                  ${index === 0 || index === 2 ? "scale-90 xl1300:scale-[0.96]" : ""}
                `}
              >
                <Skeleton className="absolute inset-0 h-full w-full" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <div className="flex items-center gap-3">
            <Skeleton className="h-[3px] w-4 rounded-[1px]" />
            <Skeleton className="h-[3px] w-6 rounded-[1px]" />
            <Skeleton className="h-[3px] w-4 rounded-[1px]" />
          </div>
        </div>
      </section>
    );
  }

  if (!banners.length) return null;
  return (
    <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 overflow-hidden py-2 lg:py-4">
      <div className="group relative h-[184px] sm:h-[220px] w-full overflow-hidden md:h-[360px] xl:h-[470px] xl1300:h-[563px]">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          className="home-banner-swiper h-full w-full"
          centeredSlides={hasMultipleSlides}
          loop={hasMultipleSlides}
          watchSlidesProgress
          observer
          observeParents
          resizeObserver
          speed={800}
          slidesPerView={isSingle ? 1 : undefined}
          initialSlide={0}
          navigation={
            hasMultipleSlides
              ? {
                  prevEl: ".home-banner-prev",
                  nextEl: ".home-banner-next",
                }
              : false
          }
          autoplay={
            hasMultipleSlides
              ? {
                  delay: 4000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          pagination={
            data.length > 3
              ? {
                  el: ".custom-pagination",
                  clickable: true,
                }
              : false
          }
          breakpoints={{
            0: {
              slidesPerView: "auto",
              spaceBetween: 0,
            },
            768: {
              slidesPerView: "auto",
              spaceBetween: 4,
            },
          }}
        >
          {banners.map((banner, index) => {
            const href = banner.promotionSlug ? `/product-collection/${banner.promotionSlug}` : "#";

            const isExternal = href.startsWith("http");
            return (
              <SwiperSlide
                key={`${banner.id}-${index}`}
                className={`!flex items-center justify-center !h-[184px] sm:!h-[220px] md:!h-[360px] xl:!h-[470px] xl1300:!h-[563px] ${isSingle ? "!w-full" : "!w-[87vw] md:!w-[78vw] xl:!w-[820px] xl1300:!w-[1000px]"}`}
              >
                <Link
                  href={href}
                  className={`home-banner-slide-card relative block h-full overflow-hidden ${isSingle ? "w-full" : "w-full"} rounded-[14px] md:rounded-[18px] xl:rounded-[20px] xl1300:rounded-[8px]`}
                  // className="home-banner-slide-card relative block h-full w-full overflow-hidden rounded-[14px] md:rounded-[18px] xl:rounded-[20px] xl1300:rounded-[8px]"
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  target={isExternal ? "_blank" : undefined}
                >
                  <Image
                    src={banner.imageUrl}
                    alt={banner.title || "banner"}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 767px) 87vw, (max-width: 991px) 78vw, 68vw"
                    className="object-cover"
                  />
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {hasMultipleSlides && (
          <>
            <button
              type="button"
              aria-label="Previous banner"
              className="
                home-banner-prev absolute top-1/2 left-2 z-20 md:flex hidden h-[42px] w-[42px] -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(17,24,39,0.06)]
                bg-[rgba(255,255,255,0.92)] text-[#111827] shadow-[0_8px_20px_rgba(0,0,0,0.08)]
                transition-all duration-200 hover:scale-105 hover:bg-white opacity-100 visible pointer-events-auto
                md:left-[max(8px,calc(50%-(78vw/2)-12px))] md:h-[64px] md:w-[64px] xl:left-[calc(50%-410px-30px)] xl:h-[64px] xl:w-[64px]
                xl1300:left-[calc(50%-500px-36px)] xl1300:opacity-0 xl1300:invisible xl1300:pointer-events-none
                xl1300:group-hover:opacity-100 xl1300:group-hover:visible xl1300:group-hover:pointer-events-auto"
            >
              <ArrowLeft strokeWidth={1.5} className="h-5 w-5 md:h-10 md:w-10 text-[#0A0A0A]" />
            </button>

            <button
              type="button"
              aria-label="Next banner"
              className="
                home-banner-next absolute top-1/2 right-2 z-20 md:flex hidden h-[42px] w-[42px] -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(17,24,39,0.06)]
                bg-[rgba(255,255,255,0.92)] text-[#111827] shadow-[0_8px_20px_rgba(0,0,0,0.08)]
                transition-all duration-200 hover:scale-105 hover:bg-white opacity-100 visible pointer-events-auto
                md:right-[max(8px,calc(50%-(78vw/2)-12px))] md:h-[64px] md:w-[64px] xl:right-[calc(50%-410px-30px)] xl:h-[64px] xl:w-[64px]
                xl1300:right-[calc(50%-500px-36px)] xl1300:opacity-0 xl1300:invisible xl1300:pointer-events-none
                xl1300:group-hover:opacity-100 xl1300:group-hover:visible xl1300:group-hover:pointer-events-auto"
            >
              <ArrowRight strokeWidth={1.5} className="h-5 w-5 md:h-10 md:w-10 text-[#0A0A0A]" />
            </button>
          </>
        )}
      </div>

      {hasMultipleSlides && (
        <div className="custom-pagination mt-6 flex justify-center" />
      )}
    </section>
  );
}