"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import './style.css';
import "swiper/css";
import "swiper/css/pagination";

import { appImages } from "@/constants/appInfo";

const banners = [
  appImages.banner,
  appImages.banner,
  appImages.banner,
  appImages.banner,
  appImages.banner,
  appImages.banner,
  appImages.banner,
];

export default function Banner() {
    return (
        <div className="w-full max-w-[1320px] mx-auto">
            <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={24}
                slidesPerView={3}
                loop
                loopAdditionalSlides={3}
                watchSlidesProgress
                speed={800}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false
                }}
                pagination={{
                    el: ".custom-pagination",
                    clickable: true
                }}
                breakpoints={{
                    0: {
                        slidesPerView: 1,
                    },
                    640: {
                        slidesPerView: 1,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    },
                }}
            >
                {banners.map((banner, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative w-[416px] h-[232px] rounded-[16px] overflow-hidden">
                        <Image
                            src={banner}
                            alt="banner"
                            fill
                            className="object-cover"
                        />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className="custom-pagination flex justify-center mt-6"></div>
        </div>
    );
}