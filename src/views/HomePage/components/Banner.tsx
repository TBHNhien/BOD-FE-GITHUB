"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "./style.css";
import "swiper/css";
import "swiper/css/pagination";
import { appImages } from "@/constants/appInfo";

const banners = [
  appImages.banner1,
  appImages.banner2,
  appImages.banner3,
  appImages.thumbEgg,
];

export default function Banner() {
  return (
    <div className="w-full max-w-full md:w-full md:max-w-[1280px] mx-auto pt-4 pb-4">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={1.2}
        loop
        speed={800}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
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
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[185px] md:h-[234px] rounded-[8px] overflow-hidden">
              <Image
                src={banner}
                alt="banner"
                fill
                sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 33vw"
                className="object-cover"
                priority={index === 0}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="custom-pagination flex justify-center mt-6"></div>
    </div>
  );
}