'use client'

import Image from "next/image"
import { appImages } from "@/constants/appInfo"

interface BannerNewsProps {
  image: string
  title: string
//   time: string
//   role: string
}

const BannerNews = ({ image, title }: BannerNewsProps) => {
    return (
        <div className="relative w-full h-[640px] overflow-hidden">
            <Image
                src={image}
                alt={title}
                fill
                priority
                className="object-cover"
            />
            {/* <div className="absolute bottom-0 w-full h-[144px] bg-gradient-to-t flex flex-col items-center justify-center gap-3 px-[148px] py-3 from-[#000000CC] via-[#00000066] to-transparent">
                <h1 className="text-white leading-10 text-4xl font-bold">{title}</h1>
                <div className="flex gap-2"> 
                    <div className="flex items-center gap-2">
                        <Image
                        src={appImages.iconCalendar}
                        alt="time"
                        width={24}
                        height={24}
                        />
                        <span className="text-base text-white font-normal leading-6">{time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Image
                            src={appImages.iconUserWhite}
                            alt="role"
                            width={24}
                            height={24}
                        />
                        <span className="text-base text-white font-normal leading-6">{role}</span>
                    </div>
                </div>
            </div> */}
        </div>
    )
}

export default BannerNews