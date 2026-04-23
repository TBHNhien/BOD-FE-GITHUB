import { appImages } from '@/constants/appInfo'
import Image from 'next/image'
import React from 'react'

const ProductAnnouncement = () => {
    return (
        <div className='bg-white w-full py-3 flex flex-col gap-5 mt-[64px] lg:mt-[90px]'>
            <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Image
                    src={appImages.bannerTCCS}
                    alt={'banner-tccs'}
                    fill
                    priority
                    className="object-cover"
                />
            </div>
            <div className='container-page py-3 my-3 gap-5 flex flex-col justify-center items-center'>
                <div className='md:w-[800px] bg-[#FFF8F5] pt-8 px-4 pb-4 flex flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl font-bold mb-3 bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent">
                        Bản Tự Công Bố Sản Phẩm
                    </h1>
                    <div className='w-full flex flex-col md:flex-row gap-3 md:justify-between'>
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
                    <div className='w-full flex flex-col md:flex-row justify-center mt-5 gap-3'>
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
                <div className='md:w-[800px] bg-[#FFF8F5] pt-8 px-4 pb-4 flex flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl font-bold mb-3 bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent">
                        Giấy Chứng Nhận Đăng Ký Doanh Nghiệp
                    </h1>
                    <Image 
                        src={appImages.tccs6}
                        alt='tccs-1'
                    />
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] pt-8 px-4 pb-4 flex flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl font-bold mb-3 bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent">
                        Bản Tự Công Bố Sản Phẩm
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
                <div className='md:w-[800px] bg-[#FFF8F5] pt-8 px-4 pb-4 flex flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl font-bold mb-3 bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent">
                        Chứng Nhận ISO 22000:2018
                    </h1>
                    <Image 
                        src={appImages.tccs9}
                        alt='tccs-1'
                    />
                </div>
                <div className='md:w-[800px] bg-[#FFF8F5] pt-8 px-4 pb-4 flex flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl font-bold mb-3 bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent">
                        Kết Quả Thử Nghiệm
                    </h1>
                    <div className='w-full flex flex-col md:flex-row gap-3 md:justify-between'>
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
                    <div className='w-full flex flex-col md:flex-row justify-center mt-5 gap-3'>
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
                <div className='w-full md:w-[800px] bg-[#FFF8F5] pt-8 px-4 pb-4 flex flex-col items-center border border-[#FDB78C] rounded-2xl'>
                    <h1 className="text-2xl text-center md:text-4xl font-bold mb-3 bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent">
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
        </div>
    )
}

export default ProductAnnouncement