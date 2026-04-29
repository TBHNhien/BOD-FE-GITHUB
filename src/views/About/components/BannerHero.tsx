'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { appImages, appVideo } from '@/constants/appInfo'
import { motion, useScroll, useTransform, Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'

interface Props {
  scrollToDiscover: () => void
}

const unionVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

const eggVariants: Variants = {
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
      className="relative flex min-h-[454px] w-full flex-col bg-white lg:h-screen xl:h-screen"
    >
      <div className="relative z-10 h-[340px] overflow-hidden lg:h-[44%] lg:flex-none bg-[#EBF3FF]">
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${videoLoaded ? 'opacity-0' : 'opacity-1'}`}
        >
          <Image
            src={appImages.bgSky}
            alt="Sky Background"
            fill
            priority
            className="object-cover"
            quality={30}
            sizes="100vw"
          />
        </div>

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
        <div className="absolute -bottom-[18px] left-0 z-10 flex w-full justify-center lg:-bottom-[6%]">
          <div className="relative h-[270px] w-[375px] overflow-visible lg:aspect-[1338/272] lg:w-[50%]">
            <div className="relative z-30 mt-14 flex w-full items-center justify-center lg:hidden">
              <div className="inline-flex h-fit w-[270px] items-center justify-center gap-1 rounded-br-[40px] rounded-tl-[40px] bg-white/85 p-4">
                <span className="flex w-[238px] animate-fade-up items-center justify-center text-center text-[24px] italic font-bold text-[#028037]">
                  {t('banner_title')}
                </span>
              </div>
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
                  className="absolute inset-0 bottom-1"
                >
                  <div className="block xs:hidden">
                    <Image
                      src={appImages.union}
                      alt="union"
                      fill
                      priority
                      quality={40}
                      sizes="100vw"
                      className="z-10 object-contain object-bottom"
                    />
                  </div>
                  <div className="hidden xs:block">
                    <Image
                      src={appImages.union}
                      alt="union"
                      fill
                      priority
                      quality={40}
                      sizes="100vw"
                      className="z-10 object-contain object-bottom"
                    />
                  </div>

                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-[100vw] -translate-x-1/2"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%)',
                    }}
                  />
                </motion.div>
              </motion.div>
              <motion.div
                variants={eggVariants}
                initial="hidden"
                animate={hasMounted ? 'visible' : 'hidden'}
                className="absolute bottom-[-1px] left-[39.5%] z-20 h-[61px] w-[61px] -translate-x-1/2 lg:w-[17%] lg:-bottom-[9%] xl:-bottom-[11.5%] 2xl:-bottom-[14%] 3xl:-bottom-[6%] lg:h-[clamp(108px,12.5vw,228px)]"
              >
                <motion.div
                  style={{ y: eggY, opacity: eggOpacity }}
                  className="absolute inset-0"
                >
                  <div className="absolute left-1/2 top-0 z-20 h-[150px] w-[150px] -translate-x-1/2 -translate-y-[45%] 3xl:-translate-y-[50%] lg:h-[280%] lg:w-[280%]">
                    <Image
                      src={appImages.sun}
                      alt="sun"
                      fill
                      quality={10}
                      sizes="(max-width: 1024px) 150px, 608px"
                      className="animate-spin-slow object-contain"
                    />
                  </div>
                  <Image
                    src={appImages.EggBanner}
                    alt="egg"
                    fill
                    quality={80}
                    priority
                    className="animate-egg-tilt object-contain"
                  />
                  <button
                    onClick={scrollToDiscover}
                    aria-label="Discover"
                    className="absolute left-1/2 top-1/2 z-30 h-full w-full -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-transparent hover:scale-105 transition-transform"
                    style={{
                      width: '80%', 
                      height: '80%'
                    }}
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 z-30 h-[5%] w-full bg-gradient-to-t from-white via-white/10 to-transparent" />
        </div>

      {/* =======  Back groud bottom  ========= */}

      <div className="relative z-10 flex w-full justify-center overflow-hidden lg:h-[56%] lg:flex-none">
        <Image
          src={appImages.bgMarkMobile}
          alt="Background Mark"
          priority
          className="z-0 block min-h-[186px] w-full object-cover lg:hidden"
          quality={50}
          sizes="(max-width: 480px) 400px, 100vw"
        />

        <Image
          src={appImages.bgMark}
          alt="Background Mark"
          priority
          fill
          className="z-0 hidden object-cover lg:block"
          sizes="100vw"
        />
        <div className="absolute left-0 top-0 z-10 h-[5%] w-full bg-gradient-to-b from-white to-transparent" />
        <div className="absolute left-1/2 top-[20%] z-20 flex w-full -translate-x-1/2 flex-col items-center gap-[170px] lg:top-[14%] lg:w-[min(64vw,817px)] lg:gap-[clamp(48px,8vh,116px)] lg:!pt-8">
          <div className=" hidden lg:block ">
            <div
              className="inline-flex h-fit items-center justify-center rounded-br-[40px] rounded-tl-[40px] bg-white/85"
              style={{ padding: 'max(12px, 1vw) max(24px, 2.5vw)', gap: 'max(4px, 0.5vw)' }}
            >
              <span
                className="flex animate-fade-up items-center justify-center text-center font-bold italic text-[#028037]"
                style={{ fontSize: 'max(24px, 2vw)', lineHeight: 1.4 }}
              >
                {t('banner_title')}
              </span>
            </div>
          </div>

          <button
            className="flex items-center justify-center gap-2 rounded-[40px] border-none
            bg-gradient-to-b from-[#FF804D] to-[#FF4900] transition-all duration-300 
            ease-out hover:scale-105 hover:shadow-xl hover:brightness-110"
            style={{
              padding: 'max(8px, 0.8vw) max(24px, 2.5vw)',
              borderWidth: 'max(2px, 0.2vw)',
              borderStyle: 'solid',
              borderColor: 'white',
            }}
            onClick={scrollToDiscover}
          >
            <span className="font-bold uppercase text-white"
              style={{ fontSize: 'max(14px, 1.2vw)', lineHeight: 1.4 }}
            >
              {t('explore')}
            </span>

            <div className="relative h-6 w-6 flex-none" 
            style={{
              width: 'max(24px, 1.5vw)',
              height: 'max(24px, 1.5vw)',
            }}
            >
              <Image
                src={appImages.scroll}
                alt="scroll"
                width={32}
                height={32}
                unoptimized
              />
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BannerHero