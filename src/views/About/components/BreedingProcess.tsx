import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { motion, Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'

function BreedingProcess() {
  const t = useTranslations('about')
  const steps = [
    {
      id: 1,
      title: t('pipeline_label1'),
      desc: t('pipeline_content1'),
      img: appImages.pipelineChicken,
    },
    {
      id: 2,
      title: t('pipeline_label2'),
      desc: t('pipeline_content2'),
      img: appImages.infrastructure,
    },
    {
      id: 4,
      title: t('pipeline_label4'),
      desc: t('pipeline_content4'),
      img: appImages.pipelineDevice,
    },
    {
      id: 5,
      title: t('pipeline_label5'),
      desc: t('pipeline_content5'),
      img: appImages.pipelineEnvironment,
    },
  ]

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.4,
      },
    },
  }

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      x: -30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <div className="w-full md:p-[40px] py-4 h-auto">
      <div className="blog-container mx-auto flex w-full flex-col items-center gap-8 md:items-start">
        <div className="mt-2 flex w-full max-w-[231px] flex-col items-center justify-center gap-1 border-b-4 md:border-b-8 border-[#028037] pb-2 md:max-w-[370px]">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-2xl font-bold text-transparent md:text-[38px]"
          >
            {t('title_pipeline')}
          </motion.h2>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"
        >
          {steps.map((step) => (
            <motion.div
              key={step.id}
              variants={cardVariants}
              whileHover={{
                scale: 1.04,
                y: -6,
                transition: { duration: 0.25, ease: 'easeOut' },
              }}
              whileTap={{ scale: 0.99 }}
              className={`group flex w-full cursor-pointer flex-col justify-between gap-6 rounded-[8px] border border-[#DEE4ED] bg-[#F7FAFD] p-3 xl:mx-auto`}
            >
              <div className="flex w-full flex-col gap-2">
                <div className="inline-flex h-8 w-fit items-center gap-1 rounded-[4px] border-l-4 border-[#028037] bg-white px-3 py-1 lg:h-[32px] lg:px-3">
                  <h3 className="cursor-pointer whitespace-nowrap bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-base font-bold leading-[20px] text-transparent md:text-sm">
                    {step.title}
                  </h3>
                </div>

                <p className="w-full cursor-pointer whitespace-pre-line text-sm font-normal leading-[22px] text-[#0F172A] lg:line-clamp-4 lg:group-hover:line-clamp-none">
                  {step.desc}
                </p>
              </div>

              <div
                className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-[8px] bg-white 
                lg:transition-all lg:duration-1000 lg:group-hover:h-0 lg:group-hover:opacity-0"
              >
                <Image
                  src={step.img}
                  alt={step.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default BreedingProcess
