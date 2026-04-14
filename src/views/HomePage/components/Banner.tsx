"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Skeleton } from "@/components/ui/skeleton";
import "./style.css";
import "swiper/css";
import "swiper/css/pagination";
import { BannerInterface } from "@/interface/banner";

interface Props {
  data: BannerInterface[];
  loading: boolean;
}

export default function Banner(props: Props) {
  const { data = [], loading } = props;
  if (loading) {
    return (
      <div className="w-full max-w-full md:w-full md:max-w-[1280px] mx-auto pt-4 pb-4">
        <div className="flex gap-4 overflow-hidden">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="relative w-full min-w-[80%] md:min-w-[48%] lg:min-w-[32%]"
            >
              <Skeleton className="h-[185px] md:h-[234px] rounded-[8px]" />
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-6">
          <Skeleton className="h-2 w-2 rounded-full" />
          <Skeleton className="h-2 w-2 rounded-full" />
          <Skeleton className="h-2 w-2 rounded-full" />
        </div>
      </div>
    );
  }

  if (!data.length) {
    return null;
  }

  return (
    <div className="w-full max-w-full md:w-full md:max-w-[1280px] mx-auto pt-4 pb-4">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={1.2}
        loop={data.length > 1}
        speed={800}
        autoplay={
          data.length > 1
            ? {
                delay: 4000,
                disableOnInteraction: false,
              }
            : false
        }
        pagination={{
          el: ".custom-pagination",
          clickable: true,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1.12,
            spaceBetween: 16,
            centeredSlides: true,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
            centeredSlides: false,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 16,
            centeredSlides: false,
          },
        }}
      >
        {data.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative w-full h-[185px] md:h-[234px] rounded-[8px] overflow-hidden">
              <Image
                src={banner.imageUrl}
                alt={banner.title || "banner"}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover"
                priority={banner.order === 1}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="custom-pagination flex justify-center mt-6" />
    </div>
  );
}