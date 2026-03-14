'use client'
import { appImages, appVideo } from '@/constants/appInfo'
import { useTranslations } from 'next-intl';
import Image from 'next/image'
import React from 'react'

interface Props{
    scrollToDiscover: () => void;
}

const BannerHero = (props: Props) => {
    const t = useTranslations("about")
    const { 
        scrollToDiscover
    } = props;
    return (
        <div className="w-full min-h-[1080px] flex flex-col">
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
                <div className="absolute -bottom-[35px] left-0 w-full flex justify-center z-10">
                    <div className="relative w-[1338px] h-[272px]">
                        <div className="absolute -top-[210px] left-[48%] -translate-x-1/2">
                            <img
                                src={appImages.sun.src}
                                alt="sun"
                                className="w-[608px] h-[608px] animate-spin-slow"
                            />
                        </div>
                        <Image 
                            src={appImages.union} 
                            alt="union" 
                        />
                        <div className="absolute left-[48%] -translate-x-1/2 bottom-0 translate-y-[20px] w-[228px] h-[228px]">
                            <Image 
                                src={appImages.EggBanner} 
                                alt="egg" 
                                className="animate-egg-tilt"
                            />
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 h-[40px] w-full bg-gradient-to-t from-white via-white/3 to-white/0 z-30 pointer-events-none" />
            </div>
            <div
                className="w-full h-[584px] bg-cover bg-center relative z-10 flex justify-center"
                style={{
                    backgroundImage: `url(${appImages.bgMark.src})`,
                }}
            >
                <div className='w-[817px] h-[223px] mt-28 flex flex-col justify-between items-center'>
                    <div className="inline-flex gap-[4px] px-[40px] py-[16px] h-[87px] rounded-tl-[40px] items-center rounded-br-[40px] bg-white/70 opacity-85 backdrop-blur-sm">
                        <span className="text-[#028037] italic text-[40px] leading-none animate-fade-up">
                            {t("banner_title")}
                        </span>
                    </div>  
                    <button
                        className="w-[510px] h-[76px] border-4 flex items-center justify-center border-white rounded-[40px]
                            bg-gradient-to-r from-[#FF804D] to-[#FF4900] py-4 px-10 transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:brightness-110"
                        onClick={scrollToDiscover}
                    >
                        <h3 className="font-bold text-[32px] text-white">
                            {t("explore")}
                        </h3>

                        <div className="w-8 h-8">
                            <Image
                                src={appImages.scroll}
                                alt="scroll"
                            />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BannerHero