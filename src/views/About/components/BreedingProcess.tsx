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
      img: appImages.pipelineFood,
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
    <div className="w-full p-4 md:p-10">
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
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5"
      >
        {steps.map((step) => (
          <motion.div
            key={step.id}
            variants={cardVariants}
            className="flex flex-col rounded-xl bg-[#0000000A] p-3"
          >
            <div className="group mb-3 overflow-hidden rounded-sm border-l-4 border-[#028037] bg-white pl-3">
              <motion.h3
                className="inline-block whitespace-nowrap bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-2xl font-bold text-transparent"
                initial={{ x: 0 }}
                whileHover={{ x: '-10%' }}
                transition={{ duration: 2, ease: 'linear' }}
              >
                {step.title}
              </motion.h3>
            </div>

            <p className="mb-5 line-clamp-3 flex-grow text-lg leading-relaxed text-[#0F172A]">
              {step.desc}
            </p>

            <div className="aspect-square overflow-hidden rounded-xl bg-gray-200">
              <Image
                src={step.img}
                alt={step.title}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default BreedingProcess
