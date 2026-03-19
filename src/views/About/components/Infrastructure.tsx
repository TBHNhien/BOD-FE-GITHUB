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
        <div className='w-full relative min-h-screen md:h-[1080px] overflow-hidden flex items-center justify-center py-4'>
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-20"
                style={{ objectPosition: "center bottom" }}
            >
                <source src={appVideo.SkyVideo} type="video/mp4" />
            </video>

            <div className='w-[400px] md:w-[800px] absolute bottom-0 right-0 opacity-40 md:opacity-100'>
                <Image 
                    src={appImages.infrastructure}
                    alt='infrastructure'
                />
            </div>
            <div className='w-full relative z-10 md:p-4 max-w-[95%] xl1300:max-w-[1400px] flex flex-col-reverse md:flex-row gap-4'>      
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-[70%] h-full grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto no-scrollbar md:overflow-visible"
                >
                    {InfrastructureData.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariants}
                            className="flex flex-col items-center text-center h-full min-h-[220px] md:min-h-[252px] self-start p-6 gap-2 rounded-[16px] border border-[#FDB78C] bg-white/70 backdrop-blur-[40px]"
                        >
                            <Image
                                src={item.image}
                                alt=""
                                width={80}
                                height={80}
                            />

                            <h3 className="text-[#EB5E25] font-bold !m-0 text-xl">
                                {t(item.title)}
                            </h3>

                            <p className="text-[#0F172A] font-normal text-sm xl1300:text-base text-justify">
                                {t(item.description)}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <div className='w-full md:w-[30%] relative'>
                    <div className="absolute -top-[135px] -right-[100px]">
                        <img
                            src={appImages.sun.src}
                            alt="sun"
                            className="w-[408px] h-[408px] animate-spin-slow"
                        />
                    </div>
                    <div className='md:absolute md:top-0 md:right-0 flex flex-col items-end w-full'>
                        <div className='w-full md:w-auto flex flex-row md:flex-col items-end justify-end 
                            gap-1 md:gap-0 border-b-[6px] md:border-b-[8px] border-[#FF4A00] pb-2 text-right
                            bg-gradient-to-t from-[#FF4A00] to-[#FF804D] bg-clip-text text-transparent'
                        >
                            <h3 className='font-bold text-3xl md:text-5xl leading-tight'>
                                {t('infra_part_1')}
                            </h3>
                            <h3 className='font-bold text-3xl md:text-5xl leading-tight'>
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