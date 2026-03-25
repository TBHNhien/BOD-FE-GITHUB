'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { appImages, appVideo } from '@/constants/appInfo'
import { motion, useScroll, useTransform, Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'

interface Props {
  scrollToDiscover: () => void
}

const unionVariants:Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

const eggVariants:Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 72 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1, delay: 0.18, ease: 'easeOut' },
  },
}

const BannerHero = (props: Props) => {
  const t = useTranslations('about')
  const { scrollToDiscover } = props
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const videoY = useTransform(scrollYProgress, [0, 1], [0, 150])
  // const videoOpacity = useTransform(scrollYProgress, [0, 0.8], [0.2, 0])

  const unionY = useTransform(scrollYProgress, [0, 1], [0, 250])
  const unionOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const eggY = useTransform(scrollYProgress, [0, 1], [0, 350])
  const eggOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  useEffect(() => {
    setHasMounted(true)
  }, [])
  return (
    <div
      ref={ref}
      className="relative flex min-h-[454px] w-full flex-col bg-white lg:h-[min(calc(100svh-64px),970px)] lg:min-h-0 lg:overflow-hidden xl:h-[min(calc(100svh-100px),970px)]"
    >
      <div className="relative z-10 h-[268px] overflow-hidden lg:h-[44%] lg:flex-none">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url(${appImages.bgSky.src})`,
            opacity: videoLoaded ? 0 : 1,
          }}
        />
        <motion.video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover duration-700`}
          style={{
            y: videoY,
            // opacity: videoOpacity,
          }}
        >
          <source src={appVideo.SkyVideo} type="video/mp4" />
        </motion.video>
        <div className="absolute -bottom-[18px] left-0 z-10 flex w-full justify-center lg:-bottom-[clamp(24px,2.5vw,35px)]">
          <div className="relative h-[270px] w-[375px] overflow-visible lg:aspect-[1338/272] lg:h-auto lg:w-[min(78vw,1338px)]">
            <div className="absolute left-[45%] top-[35%] z-0 -translate-x-1/2 lg:left-[48%] lg:top-[-78%]">
              <img
                src={appImages.sun.src}
                alt="sun"
                className="h-[240px] w-[240px] animate-spin-slow lg:h-[clamp(340px,34vw,608px)] lg:w-[clamp(340px,34vw,608px)]"
              />
            </div>
            <div className="absolute inset-0 z-10">
              <motion.div
                variants={unionVariants}
                initial="hidden"
                animate={hasMounted ? 'visible' : 'hidden'}
                className="absolute inset-0"
              >
                <motion.div
                  style={{ y: unionY, opacity: unionOpacity }}
                  className="absolute inset-0"
                >
                  <Image
                    src={appImages.union}
                    alt="union"
                    fill
                    sizes="100vw"
                    className="object-contain object-bottom"
                  />
                </motion.div>
              </motion.div>
              <motion.div
                variants={eggVariants}
                initial="hidden"
                animate={hasMounted ? 'visible' : 'hidden'}
                className="absolute bottom-[5px] left-[39%] z-20 h-[61px] w-[61px] -translate-x-1/2 lg:bottom-0 lg:h-[clamp(108px,12.5vw,228px)] lg:w-[clamp(108px,12.5vw,228px)] lg:translate-y-[clamp(8px,1.2vw,20px)]"
              >
                <motion.div
                  style={{ y: eggY, opacity: eggOpacity }}
                  className="absolute inset-0"
                >
                  <Image
                    src={appImages.EggBanner}
                    alt="egg"
                    fill
                    sizes="100vw"
                    className="animate-egg-tilt object-contain"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
        <div className="via-white/3 pointer-events-none absolute bottom-0 z-30 h-[40px] w-full bg-gradient-to-t from-white to-white/0" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[268px] z-20 h-[10px] w-full -translate-y-1/2 bg-gradient-to-b from-white/50 via-white/20 to-transparent backdrop-blur-[4px] lg:top-[44%] lg:h-[14px]"
      >
        <div className="absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      </div>
      <div
        className="static z-10 flex h-[186px] w-full justify-center bg-cover bg-center lg:relative lg:h-[56%] lg:flex-none"
        style={{
          backgroundImage: `url(${appImages.bgMark.src})`,
        }}
      >
        <div className="absolute left-1/2 top-[60px] z-20 flex w-full -translate-x-1/2 flex-col items-center gap-[152px] lg:top-[clamp(28px,8vh,130px)] lg:pt-6 lg:w-[min(64vw,817px)] lg:gap-[clamp(48px,8vh,116px)]">
          <div className="inline-flex h-fit w-[270px] items-center justify-center gap-1 rounded-br-[40px] rounded-tl-[40px] bg-white/85 p-4 lg:h-auto lg:w-auto lg:gap-3 lg:bg-white/85
           lg:px-[30px] lg:py-3">
            <span className="flex h-[66px] w-[238px] animate-fade-up items-center justify-center text-center text-[24px] font-bold italic text-[#028037] lg:h-auto lg:w-auto lg:text-[30px] lg:font-bold lg:leading-[38px]">
              {t('banner_title')}
            </span>
          </div>
          <button
            className="flex h-[48px] w-[283px] translate-y-2 items-center justify-center gap-2 rounded-[40px] border-[2px] border-white bg-gradient-to-b from-[#FF804D] to-[#FF4900] px-6 py-2 transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:brightness-110 lg:!text-2xl lg:h-[clamp(60px,6.5vw,56px)] lg:w-[min(44vw,383px)] lg:translate-y-0 lg:border-4 lg:bg-gradient-to-r lg:px-[clamp(28px,3vw,40px)] lg:py-4"
            onClick={scrollToDiscover}
          >
            <h3 className="text-[16px] font-bold leading-none text-white lg:text-[clamp(24px,2.4vw,24px)]">
              {t('explore')}
            </h3>

            <div className="h-8 w-8 flex-none lg:h-[40px] lg:w-[40px]">
              <Image src={appImages.scroll} alt="scroll" />
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BannerHero
