'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { appImages, appVideo } from '@/constants/appInfo'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  Variants,
} from 'framer-motion'
import { useTranslations } from 'next-intl'

interface Props {
  scrollToDiscover: () => void
}

const unionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
}

const eggVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 32 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.08, ease: 'easeOut' },
  },
}

function usePerformanceMode() {
  const [isMobile, setIsMobile] = useState(false)
  const [isWindows, setIsWindows] = useState(false)
  const [saveData, setSaveData] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const check = () => {
      setIsMobile(window.innerWidth < 1024)
      setIsWindows(navigator.userAgent.toLowerCase().includes('windows'))
      // @ts-expect-error navigator.connection chưa được support type đầy đủ
      setSaveData(Boolean(navigator.connection?.saveData))
    }

    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return {
    isMobile,
    isWindows,
    lowPerformanceMode: isMobile || isWindows || saveData,
  }
}

const BannerHero = ({ scrollToDiscover }: Props) => {
  const t = useTranslations('about')
  const prefersReducedMotion = useReducedMotion()
  const { lowPerformanceMode, isMobile } = usePerformanceMode()

  const [videoLoaded, setVideoLoaded] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  const shouldAnimateHeavy = useMemo(() => {
    return !prefersReducedMotion && !lowPerformanceMode
  }, [prefersReducedMotion, lowPerformanceMode])

  const shouldShowVideo = useMemo(() => {
    // máy yếu / mobile / windows thì bỏ video để nhẹ hơn
    return !lowPerformanceMode
  }, [lowPerformanceMode])

  const enableScrollMotion = shouldAnimateHeavy

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Union vẫn trượt xuống khi scroll nhưng nhẹ hơn bản cũ
  const unionY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, enableScrollMotion ? 90 : 0]
  )

  const unionOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    [1, enableScrollMotion ? 0.35 : 1]
  )

  // Egg vẫn có motion nhưng giảm biên độ để đỡ lag
  const eggY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, enableScrollMotion ? 120 : 0]
  )

  const eggOpacity = useTransform(
    scrollYProgress,
    [0, 0.65],
    [1, enableScrollMotion ? 0.2 : 1]
  )

  return (
    <div
      ref={ref}
      className="relative flex min-h-[454px] w-full flex-col bg-white lg:h-screen xl:h-screen"
    >
      <div className="relative z-10 h-[332px] overflow-hidden lg:h-[44%] lg:flex-none">
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            videoLoaded && shouldShowVideo ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <Image
            src={appImages.bgSky}
            alt="Sky Background"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {shouldShowVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onLoadedData={() => setVideoLoaded(true)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={appVideo.SkyVideo} type="video/mp4" />
          </video>
        )}

        <div className="absolute -bottom-[18px] left-0 z-10 flex w-full justify-center lg:-bottom-[clamp(24px,2.5vw,35px)]">
          <div className="relative h-[270px] w-[375px] overflow-visible lg:aspect-[1338/272] lg:h-auto lg:w-[min(78vw,1338px)]">
            <div className="absolute inset-0 z-10">
              <motion.div
                variants={unionVariants}
                initial="hidden"
                animate={hasMounted ? 'visible' : 'hidden'}
                className="absolute inset-0"
              >
                <motion.div
                  className="absolute inset-0"
                  style={
                    enableScrollMotion
                      ? {
                          y: unionY,
                          opacity: unionOpacity,
                          willChange: 'transform, opacity',
                        }
                      : undefined
                  }
                >
                  <Image
                    src={appImages.union}
                    alt="union"
                    fill
                    priority
                    sizes="100vw"
                    className="z-10 object-contain object-bottom"
                  />
                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-[100vw] -translate-x-1/2"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0) 0%, #FFFFFF 100%)',
                    }}
                  />
                </motion.div>
              </motion.div>

              <motion.div
                variants={eggVariants}
                initial="hidden"
                animate={hasMounted ? 'visible' : 'hidden'}
                className="absolute bottom-[-1px] left-[40%] z-20 h-[61px] w-[61px] -translate-x-1/2 lg:bottom-[-20px] lg:h-[clamp(108px,12.5vw,228px)] lg:w-[clamp(108px,12.5vw,228px)] lg:translate-y-[clamp(8px,1.2vw,20px)]"
                style={
                  enableScrollMotion
                    ? {
                        y: eggY,
                        opacity: eggOpacity,
                        willChange: 'transform, opacity',
                      }
                    : undefined
                }
              >
                <div className="absolute inset-0">
                  <div className="absolute left-1/2 top-0 z-20 h-[150px] w-[150px] -translate-x-1/2 -translate-y-[48%] lg:h-[clamp(340px,34vw,608px)] lg:w-[clamp(340px,34vw,608px)]">
                    <Image
                      src={appImages.sun}
                      alt="sun"
                      fill
                      priority
                      quality={isMobile ? 70 : 90}
                      sizes="(max-width: 1024px) 150px, 608px"
                      className={
                        shouldAnimateHeavy
                          ? 'object-contain animate-spin-slow'
                          : 'object-contain'
                      }
                    />
                  </div>

                  <Image
                    src={appImages.EggBanner}
                    alt="egg"
                    fill
                    priority
                    className={
                      shouldAnimateHeavy
                        ? 'object-contain animate-egg-tilt'
                        : 'object-contain'
                    }
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 z-30 h-[30px] w-full bg-gradient-to-t from-white to-white/0" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[332px] z-20 h-[10px] w-full -translate-y-1/2 bg-gradient-to-t from-white/20 via-white/5 to-transparent lg:top-[44%] lg:h-[14px]"
      >
        <div className="absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      </div>

      <div className="static z-10 flex min-h-[186px] w-full justify-center overflow-hidden lg:relative lg:h-[56%] lg:flex-none">
        <Image
          src={appImages.bgMark}
          alt="Background Mark"
          priority
          className="z-0 block object-cover lg:hidden"
          quality={45}
          width={1440}
          height={413}
          sizes="100vw"
        />
        <Image
          src={appImages.bgMark}
          alt="Background Mark"
          priority
          className="z-0 hidden object-cover lg:block"
          quality={70}
          width={1920}
          height={550}
          sizes="100vw"
        />

        <div className="absolute left-1/2 top-[120px] z-20 flex w-full -translate-x-1/2 flex-col items-center gap-[170px] lg:top-[clamp(28px,8vh,130px)] lg:w-[min(64vw,817px)] lg:gap-[clamp(48px,8vh,116px)] lg:!pt-8">
          <div
            className="inline-flex h-fit w-[270px] items-center justify-center gap-1 rounded-br-[40px] rounded-tl-[40px] bg-white/85 p-4 lg:h-auto lg:w-auto lg:gap-3 lg:bg-white/85 lg:px-10 lg:py-4"
          >
            <span className="flex w-[238px] items-center justify-center text-center text-[24px] font-bold text-[#028037] lg:h-auto lg:w-auto lg:text-[30px] lg:font-bold lg:leading-[38px]">
              {t('banner_title')}
            </span>
          </div>

          <button
            className="flex translate-y-2 items-center justify-center gap-2 rounded-[40px] border-[2px] border-white bg-gradient-to-b from-[#FF804D] to-[#FF4900] px-6 py-2 transition-transform duration-200 ease-out hover:scale-[1.02] lg:translate-y-0 lg:border-4 lg:bg-gradient-to-r lg:px-[30px] lg:py-3 xl:px-10 xl:py-4"
            onClick={scrollToDiscover}
          >
            <span className="text-base font-bold uppercase leading-5 text-white lg:text-2xl lg:leading-7 xl:text-[32px] xl:leading-9">
              {t('explore')}
            </span>

            <div className="relative h-6 w-6 flex-none xl:h-8 xl:w-8">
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