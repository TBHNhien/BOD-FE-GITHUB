import React from 'react'
import Image from 'next/image'
import { appImages, appVideo } from '@/constants/appInfo'
import { motion, Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'

const ProductionProcess = () => {
  const t = useTranslations('about')
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const layerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut' } },
  }

  const ContentBox = ({ isMobile = false }) => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`w-full max-w-[650px] rounded-2xl border-[1px] border-[#FD3F00] bg-white/95 p-4 shadow-xl backdrop-blur-sm ${
        isMobile ? '' : 'md:border-none md:p-8'
      }`}
    >
      <motion.h2
        variants={itemVariants}
        className="mb-4 inline-block border-b-[6px] border-[#FF4900] bg-gradient-to-t from-[#FF4900] to-[#FF804D] bg-clip-text pb-2 text-3xl font-bold text-transparent md:text-5xl"
      >
        {t('title_production1')} <br /> {t('title_production2')}
      </motion.h2>

      <motion.div
        variants={itemVariants}
        className="space-y-4 text-sm leading-relaxed text-[#0F172A] md:text-lg"
      >
        <p>{t('production_desc')}</p>
        <ul className="space-y-2">
          {[t('step_1'), t('step_2'), t('step_3')].map((item, index) => (
            <motion.li
              key={index}
              variants={itemVariants}
              className="flex items-center gap-3 pl-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />
              {item}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )

  return (
    <div className="relative w-full">

      {/* Mobile view */}
      <div className="flex flex-col md:hidden">
        <div className="p-4">
          <ContentBox isMobile={true} />
        </div>

        <div className="relative aspect-[375/215] w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            >
              <source src={appVideo.eggPinkVideo} type="video/mp4" />
            </video>
          </div>

          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(to top, rgba(255, 77, 79, 0.8) 0%, rgba(255, 128, 129, 0.4) 50%, transparent 100%)',
            }}
          />

          <motion.div
            variants={layerVariants}
            initial="hidden"
            whileInView="visible"
            className="absolute inset-0 z-20"
          >
            <div className="relative h-full w-full">
              <Image
                src={appImages.productionProcess}
                alt="Production Decor"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>
      </div>

     {/* Desktop view */}
      <div className="hidden overflow-hidden md:relative md:block md:aspect-[1920/1080] md:w-full">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            >
              <source src={appVideo.eggPinkVideo} type="video/mp4" />
            </video>
          </div>

          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(to top, rgba(255, 77, 79, 0.8) 0%, rgba(255, 128, 129, 0.4) 50%, transparent 100%)',
            }}
          />

          <motion.div
            variants={layerVariants}
            initial="hidden"
            whileInView="visible"
            className="absolute inset-0 z-20"
          >
            <div className="relative h-full w-full">
              <Image
                src={appImages.productionProcess}
                alt="Decor"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>

        <div className="container relative z-30 mx-auto pt-[10%] px-10">
          <div className="grid h-full grid-cols-2 items-center">
            <div />
            <div className="flex justify-end">
              <ContentBox />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductionProcess