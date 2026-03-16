import React, { useRef } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslations } from 'next-intl'

const OriginOfDream = () => {
  const containerRef = useRef(null)
  const t = useTranslations('about')
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const opacity1 = useTransform(scrollYProgress, [0, 0.4, 0.5], [1, 1, 0])
  const scale1 = useTransform(scrollYProgress, [0, 0.4], [1, 0.9])

  const opacity2 = useTransform(scrollYProgress, [0.45, 0.6, 0.9], [0, 1, 1])
  const y2 = useTransform(scrollYProgress, [0.45, 0.6], [50, 0])

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="sticky top-0 w-full items-center justify-center overflow-hidden md:flex md:h-screen">
        <div className=" inset-0 z-0 hidden md:block">
          <Image
            src={appImages.originOfDream}
            alt="Mebi Farm Desktop Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="bg-gradient-to-t from-[#F3F7FB] to-blue-100 p-4">
          <motion.div
            style={{ opacity: opacity1, scale: scale1 }}
            className="max-w-[900px] rounded-2xl bg-white p-4
            backdrop-blur-sm md:absolute  md:p-8  lg:left-[5%] lg:top-16 lg:w-[96%]  2xl:left-[16%]"
          >
            <h2 className="mb-6 inline-block border-b-8 border-[#028037] bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text pb-2 text-2xl font-bold text-transparent md:text-5xl">
              {t('title_dream')}
            </h2>

            <div className="space-y-4 text-justify leading-relaxed text-[#0F172A] text-lg">
              <p>{t('dream_content1')}</p>
              <p>{t('dream_content2')}</p>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: opacity2, y: y2 }}
            className="max-w-[1150px] rounded-2xl bg-white p-4
            backdrop-blur-sm md:absolute  md:p-8  lg:left-[4%] lg:top-16 lg:w-[90%]  2xl:left-[16%] "
          >
            <div className="mb-4 md:mb-8">
              <h2 className="inline-block border-b-[6px] border-[#028037] bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text pb-2 text-2xl font-bold text-transparent md:text-5xl">
                {t('title_dream2')}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-8 text-justify leading-relaxed text-[#0F172A] md:flex-row md:text-lg">
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="mb-2 font-bold uppercase">
                    {t('vision_label')}
                  </h3>
                  <p>{t('vision_content')}</p>
                </div>

                <div>
                  <h3 className="mb-2 font-bold uppercase">
                    {t('mission_label')}
                  </h3>
                  <ul className="list-disc space-y-2 pl-8">
                    <li>{t('mission_content1')}</li>
                    <li>{t('mission_content2')}</li>
                  </ul>
                </div>
              </div>

              <div className="w-full shrink-0 rounded-2xl border border-[#028037] bg-[#EEFCF3] p-8 md:w-[400px]">
                <div className="mb-4">
                  <h3 className="font-bold uppercase">
                    {t('core_values_label')}
                  </h3>
                  <p>{t('core_values_content')}</p>
                </div>

                <div>
                  <h3 className="font-bold uppercase">{t('target_label')}</h3>
                  <p>
                    {t('target_content1')}{' '}
                    <span className="font-bold">{t('target_content2')}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="relative aspect-[375/80] w-full md:hidden">
          <Image
            src={appImages.originBottomMobile}
            alt="Origin Bottom Mobile"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  )
}

export default OriginOfDream
