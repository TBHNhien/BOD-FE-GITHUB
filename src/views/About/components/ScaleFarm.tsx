'use client';
import { useCountUp } from '@/hook/useCountUp';
import { useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import React, { useRef } from 'react'

const ScaleFarm = () => {
  const t = useTranslations('about.scale_farm')
    const ref = useRef(null)
    const isInView = useInView(ref, {
        once: true, 
        margin: "-100px"
    })
    const area = useCountUp(72, 1200, 0, isInView)
    const chickens = useCountUp(400, 1200, 0, isInView)
    const eggs = useCountUp(1200000, 1500, 0, isInView)
    const daily = useCountUp(1000000, 1500, 0, isInView)
    const invest = useCountUp(1500, 1500, 0, isInView)
    return (
        <div ref={ref} className='w-full min-h-[660px] md:min-h-[280px] bg-white blog-container'>
            <div className='flex flex-col items-center py-4 md:py-10 justify-between'>
                <h3 className="bg-gradient-to-b mb-3 from-[#028037] to-[#029741] bg-clip-text text-transparent font-bold text-[24px] leading-8 md:text-[38px] md:leading-[46px]">
                    {t('title')}
                </h3>
                <div className='w-full flex flex-col xl:flex-row lg:h-full items-center justify-center gap-10 xl:gap-8 rounded-2xl py-10 px-2 md:px-10 border border-[#028037] bg-[#FBFEFC]'>
                  <div className="gap-10 md:gap-20 xl:gap-8 flex flex-col md:flex-row items-center">
                    <div className='flex flex-col md:items-start items-center'>
                        <div className='flex gap-1'>
                            <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent text-[48px] font-[900] leading-none'>
                                {area}
                            </h3>
                            <div className='flex flex-col'>
                                <p className='text-base bg-gradient-to-b from-[#FF804D] font-[900] to-[#FF4900] bg-clip-text text-transparent'>
                                    +
                                </p>
                                <p className='text-base bg-gradient-to-b font-[900] from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent'>
                                    ha
                                </p>
                            </div>
                        </div>
                        <p className='bg-gradient-to-b from-[#028037] to-[#029741] bg-clip-text text-transparent text-xl font-bold leading-none'>{t('area')}</p>
                    </div>
                    <div className='flex flex-col md:items-start items-center'>
                        <div className='flex gap-1'>
                            <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent text-[48px] font-[900] leading-none'>
                                {chickens}
                            </h3>
                            <div className='flex flex-col justify-end'>
                                <p className='text-base bg-gradient-to-b font-[900] from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent'>
                                    {t('thousand')}
                                </p>
                            </div>
                        </div>
                        <p className='bg-gradient-to-b from-[#028037] to-[#029741] bg-clip-text text-transparent text-xl font-bold leading-none'>{t('chicken')}</p>
                    </div>
                    <div className='flex flex-col md:items-start items-center'>
                        <div className='flex gap-1'>
                            <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent text-[48px] font-[900] leading-none'>
                                {(eggs / 1000000).toFixed(1)}
                            </h3>
                            <div className='flex flex-col'>
                                <p className='text-base bg-gradient-to-b from-[#FF804D] font-[900] to-[#FF4900] bg-clip-text text-transparent'>
                                    +
                                </p>
                                <p className='text-base bg-gradient-to-b font-[900] from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent'>
                                    {t('million')}
                                </p>
                            </div>
                        </div>
                        <p className='bg-gradient-to-b from-[#028037] to-[#029741] bg-clip-text text-transparent text-xl font-bold leading-none'>{t('laying_hen')}</p>
                    </div>
                  </div>
                  <div className="gap-10 md:justify-between xl:gap-8 flex flex-col md:flex-row">
                    <div className='flex flex-col md:items-start items-center'>
                        <div className='flex gap-1'>
                            <h3 className='capitalize bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent text-[48px] font-[900] leading-none'>
                                {(daily / 1000000).toFixed(0)} {t('million')}
                            </h3>
                            <div className='flex flex-col justify-end'>
                                <p className='text-base bg-gradient-to-b font-[900] from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent'>
                                    {t('egg')}
                                </p>
                            </div>
                        </div>
                        <p className='bg-gradient-to-b from-[#028037] to-[#029741] bg-clip-text text-transparent text-xl font-bold leading-none'>{t('daily_supply')}</p>
                    </div>
                    <div className='flex flex-col md:items-start items-center'>
                        <div className='flex gap-1'>
                            <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent text-[48px] font-[900] leading-none'>
                                {invest.toLocaleString('vi-VN')}
                            </h3>
                            <div className='flex flex-col justify-end'>
                                <p className='text-base bg-gradient-to-b font-[900] from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent'>
                                    {t('billion')}
                                </p>
                            </div>
                        </div>
                        <p className='bg-gradient-to-b from-[#028037] to-[#029741] bg-clip-text text-transparent text-xl font-bold leading-none'>{t('total_investment')}</p>
                    </div>
                  </div>
                </div>
            </div>
        </div>
    )
}

export default ScaleFarm