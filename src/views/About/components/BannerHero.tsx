'use client'

import React from 'react'
import Image from 'next/image'
import { appImages, appVideo } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

interface Props {
  scrollToDiscover: () => void
}

const BannerHero = (props: Props) => {
  const t = useTranslations('about')
  const { scrollToDiscover } = props
  return (
    <div className="relative flex min-h-[454px] w-full flex-col bg-white lg:min-h-[1080px]">
      <div className="relative z-10 h-[268px] overflow-hidden lg:h-auto lg:flex-1">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          style={{ objectPosition: 'center bottom' }}
        >
          <source src={appVideo.SkyVideo} type="video/mp4" />
        </video>
        <div className="absolute -bottom-[18px] left-0 z-10 flex w-full justify-center lg:-bottom-[35px]">
          <div className="relative h-[270px] w-[375px] overflow-visible lg:h-[272px] lg:w-[1338px]">
            <div className="absolute left-[45%] top-[35%] z-0 -translate-x-1/2 lg:-top-[210px] lg:left-[48%]">
              <img
                src={appImages.sun.src}
                alt="sun"
                className="h-[240px] w-[240px] animate-spin-slow lg:h-[608px] lg:w-[608px]"
              />
            </div>
            <div className="absolute inset-0 z-10">
              <Image
                src={appImages.union}
                alt="union"
                fill
                sizes="100vw"
                className="object-contain object-bottom"
              />
              <div className="absolute bottom-[5px] left-[48%] z-20 h-[61px] w-[61px] -translate-x-1/2 lg:bottom-0 lg:left-[48%] lg:h-[228px] lg:w-[228px] lg:translate-y-[20px]">
                <Image
                  src={appImages.EggBanner}
                  alt="egg"
                  fill
                  sizes="100vw"
                  className="animate-egg-tilt object-contain"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="via-white/3 pointer-events-none absolute bottom-0 z-30 h-[40px] w-full bg-gradient-to-t from-white to-white/0" />
      </div>
      <div
        className="static z-10 flex h-[186px] w-full justify-center bg-cover bg-center lg:relative lg:h-[584px]"
        style={{
          backgroundImage: `url(${appImages.bgMark.src})`,
        }}
      >
      <div className="absolute left-1/2 top-[60px] z-20 flex w-full -translate-x-1/2 flex-col items-center gap-[152px] lg:static lg:mt-28 lg:h-[223px] lg:w-[817px] lg:translate-x-0 lg:translate-y-0 lg:justify-between lg:gap-0">
          <div className="inline-flex h-fit w-[270px] items-center justify-center gap-1 rounded-br-[40px] rounded-tl-[40px] bg-white/85 p-4 lg:h-[87px] lg:w-auto lg:bg-white/70 lg:px-10 lg:py-4">
            <span className="flex h-[66px] w-[238px] animate-fade-up items-center justify-center text-center text-[24px]  font-bold italic text-[#028037] lg:h-auto lg:w-auto lg:font-semibold lg:text-[40px] lg:leading-none">
              {t('banner_title')}
            </span>
          </div>
          <button
            className="flex h-[48px] w-[283px] translate-y-2 items-center justify-between gap-2 rounded-[40px] border-[2px] border-white bg-gradient-to-b from-[#FF804D] to-[#FF4900] px-6 py-2 transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:brightness-110 lg:h-[76px] lg:w-[510px] lg:translate-y-0 lg:justify-center lg:border-4 lg:bg-gradient-to-r lg:px-10 lg:py-4"
            onClick={scrollToDiscover}
          >
            <h3 className="text-[16px] font-bold leading-none text-white lg:text-[32px]">
              {t('explore')}
            </h3>

            <div className="h-8 w-8">
              <Image src={appImages.scroll} alt="scroll" />
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BannerHero
