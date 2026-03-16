'use client'
import { appImages, appVideo } from '@/constants/appInfo'
import React from 'react'

const PartnerMebiFarm = () => {
    return (
        <div className="w-full min-h-[900px] flex flex-col">
            <div className="flex-1 relative overflow-hidden z-20">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                    style={{ objectPosition: "center bottom" }}
                >
                    <source src={appVideo.SkyVideo} type="video/mp4" />
                </video>
                <div className="absolute bottom-0 h-[40px] w-full bg-gradient-to-t from-white via-white/3 to-white/0 z-30 pointer-events-none" />
            </div>
            <div
                className="w-full h-[584px] bg-cover bg-center relative z-10 flex justify-center"
                style={{
                    backgroundImage: `url(${appImages.bgMark.src})`,
                }}
            >
            </div>
        </div>
    )
}

export default PartnerMebiFarm