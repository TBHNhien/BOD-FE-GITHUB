"use client";

import Image from "next/image";

import { appImages } from "@/constants/appInfo";

export default function Banner() {
    return (
        <div
            className="w-full h-[150px] xs:h-[200px] sm:h-[250px] md:h-[320px] ipadMini:h-[300px]  ipadAir:h-[300px] ipadPro:h-[320px] ipadProLarge:h-[400px] lg:h-[400px] xl:h-[480px] xl1440:h-[552px] 2xl:h-[520px] flex justify-center bg-cover bg-center bg-no-repeat"
        >
            <div className="w-full h-full relative">
                <Image
                    src={appImages.affiliateBanner}
                    alt="banner"
                    className="w-full h-full object-cover 2xl:object-fill"
                />
            </div>
        </div>
    );
}