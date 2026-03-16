import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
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
  return (
    <div className="relative w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="absolute inset-0 z-0 hidden md:block"
      >
        <Image
          src={appImages.productionProcess}
          alt="Mebi Farm background"
          fill
          className="object-cover"
        />
      </motion.div>

      <div className="flex w-full flex-col md:relative md:h-[1150px]">
        <div className="container relative z-10 mx-auto h-full p-4 md:p-10">
          <div className="grid h-full grid-cols-1 items-start md:grid-cols-2">
            <div className="hidden md:block"></div>
            <div className="flex justify-end md:pt-[30%]">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="w-full max-w-[650px] rounded-2xl border-[1px] border-[#FD3F00] bg-white/95 p-4 backdrop-blur-sm md:border-none md:p-8"
              >
                <motion.h2
                  variants={itemVariants}
                  className="mb-6 inline-block border-b-[6px] border-[#FF4900] bg-gradient-to-t from-[#FF4900] to-[#FF804D] bg-clip-text pb-2 text-4xl font-bold text-transparent md:text-5xl"
                >
                  {t("title_production1")} <br /> {t("title_production2")}
                </motion.h2>

                <motion.div
                  variants={itemVariants}
                  className="text-sm leading-relaxed text-[#0F172A] md:text-lg"
                >
                  <p>
                  {t("production_desc")}
                  </p>

                  <ul>
                    {[
                      t("step_1"),
                      t("step_2"),
                      t("step_3"),
                    ].map((item, index) => (
                      <motion.li
                        variants={itemVariants}
                        key={index}
                        className="flex items-center gap-3 pl-2"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative aspect-[375/215] w-full md:hidden">
        <Image
          src={appImages.productionProcess}
          alt="Mebi Farm process mobile"
          fill
          className="object-cover object-center"
        />
      </div>
    </div>
  )
}

export default ProductionProcess
