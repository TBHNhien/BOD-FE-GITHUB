import { appImages } from '@/constants/appInfo'
import Image from 'next/image'
import React from 'react'
import { useTranslations } from 'next-intl'

const ProductAnnouncement = () => {
    const t = useTranslations('product_announcement')
    return (
        <div className='flex flex-col gap-4 md:gap-8 md:pb-8 pb-4 mt-[64px] lg:mt-[100px] text-justify'>
            <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Image
                    src={appImages.bannerTCCS}
                    alt={'banner-tccs'}
                    fill
                    priority
                    className="object-cover"
                />
            </div>
            <div className='container-page gap-4 flex flex-col justify-center items-center'>
                <div className='md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        {t('title_tccs')}
                    </h1>
                    <div className='w-full flex flex-col md:flex-row gap-4 md:gap-2 md:justify-between'>
                        <div className='md:w-[50%]'>
                            <Image 
                                src={appImages.tccs1}
                                alt='tccs-1'
                            />
                        </div>
                        <div className='md:w-[50%]'>
                            <Image 
                                src={appImages.tccs2}
                                alt='tccs-1'
                            />
                        </div>
                    </div>
                    <div className='w-full flex flex-col md:flex-row justify-center gap-4 md:gap-2'>
                        <div className='md:w-[33%]'>
                            <Image 
                                src={appImages.tccs3}
                                alt='tccs-1'
                            />
                        </div>
                        <div className='md:w-[33%]'>
                            <Image 
                                src={appImages.tccs4}
                                alt='tccs-1'
                            />
                        </div>
                        <div className='md:w-[33%]'>
                            <Image 
                                src={appImages.tccs5}
                                alt='tccs-1'
                            />
                        </div>
                    </div>
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        {t('title_business_cert')}
                    </h1>
                    <Image 
                        src={appImages.tccs6}
                        alt='tccs-1'
                    />
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        {t('title_decision_cert')}
                    </h1>
                    <div className='w-full flex flex-col md:flex-row gap-3 md:justify-between'>
                        <div className='md:w-[50%]'>
                            <Image 
                                src={appImages.tccs7}
                                alt='tccs-1'
                            />
                        </div>
                        <div className='md:w-[50%]'>
                            <Image 
                                src={appImages.tccs8}
                                alt='tccs-1'
                            />
                        </div>
                    </div>
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        {t('title_iso_cert')}
                    </h1>
                    <Image 
                        src={appImages.tccs9}
                        alt='tccs-1'
                    />
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        {t('title_test_result')}
                    </h1>
                    <div className='w-full flex flex-col md:flex-row gap-4 md:justify-between'>
                        <div className='md:w-[50%]'>
                            <Image 
                                src={appImages.tccs10}
                                alt='tccs-1'
                            />
                        </div>
                        <div className='md:w-[50%]'>
                            <Image 
                                src={appImages.tccs11}
                                alt='tccs-1'
                            />
                        </div>
                    </div>
                    <div className='w-full flex flex-col md:flex-row justify-center gap-4'>
                        <div className='md:w-[33%]'>
                            <Image 
                                src={appImages.tccs12}
                                alt='tccs-1'
                            />
                        </div>
                        <div className='md:w-[33%]'>
                            <Image 
                                src={appImages.tccs13}
                                alt='tccs-1'
                            />
                        </div>
                        <div className='md:w-[33%]'>
                            <Image 
                                src={appImages.tccs14}
                                alt='tccs-1'
                            />
                        </div>
                    </div>
                </div>
                <div className='w-full md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        {t('title_packaging_label')}
                    </h1>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-x-2 gap-y-4'>
                        <Image 
                            src={appImages.tccs15}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs16}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs17}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs18}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs19}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs20}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs21}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs22}
                            alt='tccs-1'
                        />
                        <Image 
                            src={appImages.tccs23}
                            alt='tccs-1'
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductAnnouncement