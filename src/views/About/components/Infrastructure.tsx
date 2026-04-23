'use client';
import { appImages, appVideo } from '@/constants/appInfo';
import { InfrastructureData } from '@/constants/data';
import Image from 'next/image';
import React from 'react'
import { motion, Variants } from "framer-motion"
import { useTranslations } from 'next-intl';

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2
    }
  }
}

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
    filter: "blur(6px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] 
    }
  }
}

const Infrastructure = () => {
    const t = useTranslations('about.infrastructure')
    
    return (
        <div className='w-full relative min-h-screen lg:h-[1080px] overflow-hidden flex items-center justify-center'>
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "center bottom" }}
            >
                <source src={appVideo.SkyVideo} type="video/mp4" />
            </video>

            <div className="absolute bottom-0 right-0 w-[33.333vw] lg:opacity-100">
                <Image
                    src={appImages.infrastructure}
                    alt="infrastructure"
                    className="w-full h-auto"
                    sizes="33vw"
                />
            </div>
            <div className='relative z-10 blog-container flex flex-col-reverse lg:flex-row gap-4 py-3]'>      
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="h-full grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto no-scrollbar lg:overflow-visible lg:w-[800px]"
                >
                    {InfrastructureData.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariants}
                            className="flex flex-col items-center text-center h-full p-6 gap-2 rounded-[16px] border border-[#FDB78C] bg-white/75 backdrop-blur-[40px]"
                        >
                            <div className='flex flex-col gap-4 items-center'>
                                <Image
                                    src={item.image}
                                    alt=""
                                    width={64}
                                    height={64}
                                />

                                <h3 className="text-[#EB5E25] font-bold !m-0 text-xl leading-7 whitespace-pre-line">
                                    {t(item.title)}
                                </h3>
                            </div>

                            <p className="text-[#0F172A] text-left font-normal leading-5 text-sm lg:text-xs whitespace-pre-line">
                                {t(item.description)}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <div className='w-full lg:w-[25%] relative'>
                    <div className="z-0 absolute -top-[70px] -right-[20px] lg:-top-[220px] lg:-right-[200px] 
                        w-[208px] h-[208px] lg:w-[608px] lg:h-[608px]"> 
                        <Image
                            src={appImages.sun}
                            alt="sun"
                            fill
                            priority
                            quality={90}
                            sizes="(max-width: 1024px) 208px, 408px"
                            className="animate-spin-slow object-contain"
                        />
                    </div>
                    <div className='relative z-10 lg:absolute lg:top-0 lg:right-0 flex flex-col my-3 items-end container-page'>
                        <div className='w-full lg:w-[186px] flex flex-row lg:flex-col lg:items-start lg:justify-start justify-end
                            gap-1 lg:gap-0 border-b-[4px] lg:border-b-[8px] border-[#FF4A00] pb-3 lg:pb-4 text-right
                            bg-gradient-to-t from-[#FF4A00] to-[#FF804D] bg-clip-text text-transparent'
                        >
                            <h3 className='lg:w-[150px] text-end font-bold text-[24px] lg:text-[38px] leading-[32px] leading-[32[px] lg:leading-[46px]'>
                                {t('infra_part_1')}
                            </h3>
                            <h3 className='lg:w-[150px] text-end lg:text-start font-bold text-[24px] lg:text-[38px] leading-[32px] leading-[32[px] lg:leading-[46px]'>
                                {t('infra_part_2')}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Infrastructure