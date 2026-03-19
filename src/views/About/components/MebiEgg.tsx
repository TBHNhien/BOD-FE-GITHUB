import { appImages } from '@/constants/appInfo'
import { motion, Variants } from "framer-motion"
import Image from 'next/image'
import React from 'react'
import { useTranslations } from 'next-intl'

const titleVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.3
    }
  }
}

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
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

const MebiEgg = () => {
    const t = useTranslations('about.mebi_egg')
    return (
        <div 
            className='w-full p-4 md:p-10 bg-cover bg-center bg-white'
            style={{
                backgroundImage: `url(${appImages.backGround5.src})`
            }}
        >   
            <div className='w-full max-w-[1200px] flex flex-col mx-auto'>
                <motion.div
                    variants={titleVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-center justify-center"
                >
                    <h3 className="bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent font-bold md:font-[900] text-[40px] md:text-[56px] uppercase text-center">
                        {t('egg_part_1')}
                    </h3>
                    <p className="text-[#028D3E] text-[24px] md:text-[40px] mb-3 font-bold text-center">
                        {t('egg_part_2')}
                    </p>
                </motion.div>
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-120px" }}
                    className='flex flex-col gap-10'
                >
                    <motion.div 
                        variants={itemVariants}
                        className='w-full flex flex-col md:flex-row gap-10'
                    >
                        <div className='w-full md:hidden'>
                            <div className='relative w-full aspect-[400/430]'>
                                <Image
                                    src={appImages.eggFood}
                                    alt='egg-food'
                                    fill
                                    className='object-contain'
                                />
                            </div>
                        </div>

                        <div className='flex-1 flex items-center'>
                            <div className='p-4 md:p-8 w-full shadow-sm flex flex-col bg-white rounded-2xl border-l border-t border-[#EB5E25]'>
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent font-bold text-[28px] md:text-[32px] uppercase'>
                                    {t('title1')}
                                </h3>
                                <div className='flex flex-col gap-5 text-justify'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span1')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description1')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span2')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description2')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='hidden md:block md:w-[400px] shrink-0'>
                            <div className='relative w-full aspect-[400/430]'>
                                <Image
                                    src={appImages.eggFood} 
                                    alt='egg-food'
                                    fill
                                    className='object-contain'
                                />
                            </div>
                        </div>
                    </motion.div>
                    <motion.div 
                        variants={itemVariants}
                        className='w-full flex flex-col md:flex-row gap-10'
                    >
                        <div className='w-full md:w-[400px] md:shrink-0'>
                            <div className='relative w-full aspect-[400/430]'>
                                <Image
                                    src={appImages.aboutLabor}
                                    alt='egg-food'
                                    fill
                                    className='object-contain'
                                />
                            </div>
                        </div>
                        <div className='flex-1 flex items-center'>
                            <div className='p-4 md:p-8 w-full shadow-sm flex flex-col bg-white rounded-2xl border-l border-t border-[#EB5E25]'>
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent font-bold text-[28px] md:text-[32px] uppercase'>
                                    {t('title2')}
                                </h3>
                                <div className='flex flex-col gap-5 text-justify'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span3')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description3')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span4')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description4')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span5')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description5')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span6')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description6')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div 
                        variants={itemVariants}
                        className='w-full flex flex-col md:flex-row gap-10'
                    >
                        <div className='w-full md:hidden'>
                            <div className='relative w-full aspect-[400/430]'>
                                <Image
                                    src={appImages.aboutScience}
                                    alt='egg-food'
                                    fill
                                    className='object-contain'
                                />
                            </div>
                        </div>
                        <div className='flex-1 flex items-center'>
                            <div className='p-4 md:p-8 w-full shadow-sm flex flex-col bg-white rounded-2xl border-l border-t border-[#EB5E25]'>
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent font-bold text-[28px] md:text-[32px] uppercase'>
                                    {t('title3')}
                                </h3>
                                <div className='flex flex-col gap-5 text-justify'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span7')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description7')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span8')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description8')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-bold'>{t('span9')}</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>{t('description9')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='hidden md:block md:w-[400px] shrink-0'>
                            <div className='relative w-full aspect-[400/430]'>
                                <Image
                                    src={appImages.aboutScience}
                                    alt='egg-food'
                                    fill
                                    className='object-contain'
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default MebiEgg