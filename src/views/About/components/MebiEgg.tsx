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
            className='w-full py-4 md:p-10 bg-cover bg-center bg-white relative overflow-hidden isolate'
            // style={{
            //     backgroundImage: `url(${appImages.backGround5.src})`
            // }}
        >   
            <div className="block xs:hidden">
                <Image
                    src={appImages.bgEggMobile}
                    alt="Background Pattern"
                    fill
                    className="object-cover object-center -z-10"
                    sizes="100vw"
                />
            </div>

            <div className="hidden xs:block">
                <Image
                    src={appImages.backGround5}
                    alt="Background Pattern"
                    fill
                    className="object-cover object-center -z-10"
                    sizes="100vw"
                />
            </div>

            <div className='w-full blog-container flex flex-col'>
                <motion.div
                    variants={titleVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-center justify-center"
                >
                    <h3 className="bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent font-bold md:font-[900] text-[30px] md:w-full md:text-[56px] uppercase text-center">
                        {t('egg_part_1')}
                    </h3>
                    <p className="text-[#028D3E] text-xl leading-6 md:text-[38px] md:leading-10 mb-3 font-bold text-center">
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
                        <div className='flex-1 flex items-center order-2 md:order-1'>
                            <div className='p-4 md:p-8 w-full shadow-sm flex flex-col bg-white rounded-2xl border-l border-t border-[#EB5E25]'>
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-center md:text-left text-transparent font-bold text-[30px] uppercase'>
                                    {t('title1')}
                                </h3>
                                <div className='flex flex-col gap-5'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span1')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description1')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span2')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description2')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='w-full md:w-[400px] order-1 md:order-2'>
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
                        <div className='w-full md:w-[400px]'>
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
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-center md:text-left text-transparent font-bold text-[30px] uppercase'>
                                    {t('title2')}
                                </h3>
                                <div className='flex flex-col gap-5'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span3')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description3')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span4')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description4')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span5')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description5')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span6')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description6')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div 
                        variants={itemVariants}
                        className='w-full flex flex-col md:flex-row gap-10'
                    >
                        <div className='flex-1 flex items-center order-2 md:order-1'>
                            <div className='p-4 md:p-8 w-full shadow-sm flex flex-col bg-white rounded-2xl border-l border-t border-[#EB5E25]'>
                                <h3 className='bg-gradient-to-b text-center md:text-left from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent font-bold text-[30px] uppercase'>
                                    {t('title3')}
                                </h3>
                                <div className='flex flex-col gap-5'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span7')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description7')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span8')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description8')}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-xl md:text-2xl leading-7 lg:leading-10 font-bold'>{t('span9')}</h3>
                                        <p className='text-sm leading-5 lg:text-base lg:leading-6 font-normal text-[#0F172A]'>{t('description9')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='w-full md:w-[400px] order-1 md:order-2'>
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