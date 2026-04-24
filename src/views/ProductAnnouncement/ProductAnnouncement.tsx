"use client"
import { Button } from '@/components/ui/button';
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView';
import Image from 'next/image'
import { useRouter } from 'next/navigation';
import React from 'react'

const ProductAnnouncement = () => {
    const { isAppWebView } = useAppWebView();
    const router = useRouter();

    const handleBackToList = () => {
        sessionStorage.setItem('news_list_back_loading', '1');
        router.back();
    };
    return (
        <div className={`flex flex-col gap-4 md:gap-8 md:pb-8 ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px] mb-4 md:mb-0'} text-justify`}>
            <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Button
                    onClick={handleBackToList}
                    className='md:hidden absolute top-4 p-[10px] left-4 flex items-center justify-center z-20 rounded-full border border-[#E5E5E5] bg-white/50 hover:bg-white'
                    >
                    <Image 
                        src={appImages.iconBack}
                        alt='icon-back'
                        width={20}
                        height={20}
                    />
                </Button>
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
                        Bản Tự Công Bố Sản Phẩm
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
                        Giấy Chứng Nhận Đăng Ký Doanh Nghiệp
                    </h1>
                    <Image 
                        src={appImages.tccs6}
                        alt='tccs-1'
                    />
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        Quyết Định Về Việc Cấp Giấy Chứng Nhận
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
                        Chứng Nhận ISO 22000:2018
                    </h1>
                    <Image 
                        src={appImages.tccs9}
                        alt='tccs-1'
                    />
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] md:pt-8 p-4 flex gap-4 flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl leading-9 md:leading-10 font-bold bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent md:mb-3">
                        Kết Quả Thử Nghiệm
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
                        Nhãn Bao Bì Pinky Egg
                    </h1>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-2'>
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
            <Button 
                className='w-[225px] md:hidden bg-[#F5F5F5] shadow-xs mx-4 px-2 py-4 flex gap-2 rounded-[8px] hover:bg-[#F5F5F5]'
                onClick={handleBackToList}
            >
                <Image 
                    src={appImages.iconBack}
                    alt='icon-back'
                    width={16}
                    height={16}
                />
                <p className='text-sm font-medium text-[#171717]'>Quay về danh sách bài viết</p>
            </Button>
        </div>
    )
}

export default ProductAnnouncement