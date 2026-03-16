'use client'

import { appImages } from "@/constants/appInfo"
import Image from "next/image"
import { Play, Pause } from "lucide-react"
import { useState } from "react"

interface Props {
    title: string
    isCenter?: boolean
    image?: string
    onPlay?: () => void
}

const VideoCard = (props: Props) => {
    const {
        title,
        isCenter = false,
        image = appImages.BannerTVC,
        onPlay
    } = props
    return (
        <div
            className={`rounded-[8px] overflow-hidden shadow-md ${isCenter ? "w-[800px] h-[515px]" : "w-[400px] border-2 border-white mt-10 h-[290px]"}`}
        >
            <div
                className="bg-gradient-to-r from-[#FF804D] to-[#FF4900] text-white font-bold flex items-center justify-center"
                style={{
                    height: isCenter ? "65px" : "65px",
                    fontSize: isCenter ? "28px" : "20px"
                }}
            >
                {title}
            </div>

            <div className={`relative ${isCenter ? 'h-[450px]' : 'h-[225px]'}`}>
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className={`rounded-full hover:opacity-85 w-[80px] h-[80px] bg-[#FF804D]/70 cursor-pointer backdrop-blur-sm flex items-center justify-center`}
                        onClick={onPlay}
                    >
                        <Image 
                            src={appImages.iconPlay}
                            alt="icon-play"
                            width={25}
                            height={28.87}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VideoCard
