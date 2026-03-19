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
      id: 3,
      title: t('pipeline_label3'),
      desc: t('pipeline_content3'),
      img: appImages.pipelineWater,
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
    <div className="w-full gap-8 p-[12px] md:px-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="mb-6 inline-block border-b-8 border-[#028037] bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text pb-2 text-3xl font-bold text-transparent md:text-5xl"
      >
        {t('title_pipeline')}
      </motion.h2>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 gap-8 lg:grid-cols-5"
      >
        {steps.map((step) => (
          <motion.div
            key={step.id}
            variants={cardVariants}
            whileHover={{
              scale: 1.05,
              y: -6,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="flex w-[345px] max-w-[345px] flex-col gap-6 rounded-xl bg-[#0000000A] p-3"
          >
            <div className="flex w-[321px] max-w-[321px] flex-col gap-2">
              <div className="inline-flex h-10 w-fit items-center gap-1 rounded border-l-4 border-[#028037] bg-white px-3 py-2">
                <h3 className="whitespace-nowrap bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-[16px] font-bold leading-[24px] text-transparent">
                  {step.title}
                </h3>
              </div>

              <p className="w-[321px] max-w-[321px] text-sm font-normal leading-[22px] text-[#0F172A]">
                {step.desc}
              </p>
            </div>

            <div className="flex h-[321px] w-[321px] max-w-[321px] items-center justify-center overflow-hidden rounded-xl bg-gray-200 ">
              <Image
                src={step.img}
                alt={step.title}
                className="h-[321px] w-[321px] object-cover"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default BreedingProcess
