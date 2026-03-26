'use client';
import NewsContainer from '@/components/news/NewsContainer';
import { Separator } from '@/components/ui/separator';
import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import React from 'react'

const Content8 = () => {
    return (
        <NewsContainer
            bannerImage={appImages.bannerBlog8.src}
            bannerTitle=''
            bannerTime=''
            bannerRole=''
        >
            <div className='flex flex-col gap-1 mb-1'>
                <div className='flex flex-col gap-4 pb-4'>
                    <h1
                        className='text-[36px] leading-[49px] font-black uppercase text-[#0A0A0A]'
                    >
                        doanh nghiệp bắt tay đưa trứng gà “thuần chay&quot; vào hệ thống bán lẻ
                    </h1>
                    <div className='flex items-center gap-4'>
                        <div className='flex items-center gap-1'>
                            <Image
                                src={appImages.iconCalendarDays}
                                alt='time'
                                width={24}
                                height={24}
                            />
                            <span className='text-sm text-[#737373] leading-5'>Tháng 8 27, 2025</span>
                        </div>
                        <div className='flex items-center gap-1'>
                            <Image
                                src={appImages.iconUser}
                                alt='role'
                                width={24}
                                height={24}
                            />
                            <span className='text-sm text-[#737373] leading-5'>Admin</span>
                        </div>
                    </div>
                </div>
                
                <Separator className='h-[1px] w-[calc(100%+32px)] mx-[-16px]'/>

                <div className='mt-4 flex flex-col gap-6'>
                    <div className='flex flex-col gap-4'>
                        <Image
                            src={appImages.contractBlog8}
                            alt='Mebi Farm tại sự kiện'
                            className='h-[592px] object-cover rounded-[8px]'
                        />
                
                        <p className='text-sm italic font-normal text-center leading-5'>Hình 1. Bà Lâm Thúy Ái, Tổng giám đốc Mebi Farm và bà Phạm Thị Ngọc Hà, Tổng giám đốc Công ty TNHH San Hà ký kết hợp tác tiêu thụ dòng sản phẩm trứng gà thuần chay. Ảnh: Thiên Long.</p>
                    </div>


                    <div className='p-6 border-y border-[#EB5E25]'>
                        <p className='text-[#EB5E25] text-[20px] leading-7 italic font-bold text-center'>“Chúng tôi rất trân quý cơ duyên giữa Mebi Farm và San Hà, bởi cả hai doanh nghiệp đều chung khát vọng xây dựng một nền thực phẩm sạch, tử tế cho người Việt. Sự hợp tác này không chỉ dừng lại ở việc đưa trứng Pinky vào hệ thống siêu thị cao cấp, mà còn là hành trình cùng nhau lan tỏa giá trị của nông nghiệp minh bạch, nhân văn và bền vững. Tôi tin rằng, khi những giá trị ấy gặp được nhau thì hành trình mang thực phẩm sạch đến với mọi gia đình Việt sẽ ngày càng mạnh mẽ và ý nghĩa hơn” bà Ái chia sẻ.</p>
                    </div>

                    <div className='flex flex-col gap-4'>
                        <p>Theo thỏa thuận, sản phẩm trứng gà hồng Pinky Egg của Mebi Farm sẽ chính thức được phân phối trong hệ thống San Hà Foodstore, mở rộng kênh tiêu thụ cho dòng sản phẩm trứng thuần chay không kháng sinh, không hormone, được sản xuất theo chuỗi khép kín chuẩn Nhật Bản, đạt chứng nhận ISO 22000 và HACCP.</p>
                        <p>Bà Lâm Thúy Ái – Tổng giám đốc Mebi Farm cho biết, việc hợp tác với San Hà nhằm mở rộng kênh tiêu thụ sản phẩm trứng an toàn, có thể truy xuất nguồn gốc rõ ràng.</p>
                        <p>Bà nhấn mạnh, với Mebi Farm, mỗi quả trứng Pinky là một cam kết về chất lượng, sự tử tế và tình yêu thương con người</p>
                    </div>

                    <div className='flex gap-6 items-center'>
                        <div className='w-[432.5px] flex flex-col gap-4'>
                            <Image
                                src={appImages.workShopBlog8}
                                alt='Mebi Farm tại sự kiện'
                                className='h-[288px] object-cover rounded-[8px]' 
                            />
                            <p className='text-center text-sm italic leading-5'>Hình 2. Trứng gà hồng Pinky Egg của Mebi Farm được giới thiệu tại triển lãm Vietstock 2025. Ảnh: Nguyễn Thủy.</p>
                        </div>
                        <div className='flex-1 flex flex-col gap-4'>
                            <p>Về phía San Hà, bà Phạm Thị Ngọc Hà, Tổng giám đốc bày tỏ ấn tượng với quy trình khép kín và triết lý “gà ăn chay – trứng sạch” của Mebi Farm. “Pinky Egg là sản phẩm xứng đáng có mặt trong các quầy hàng cao cấp của San Hà Foodstore, bổ sung nguồn trứng đạt chuẩn giúp đa dạng lựa chọn cho người tiêu dùng tại hệ thống”, bà Phạm Thị Ngọc Hà nói.</p>
                            <p>Việc kết nối giữa nhà sản xuất và kênh bán lẻ được kỳ vọng góp phần ổn định nguồn cung thực phẩm an toàn, thúc đẩy chuỗi giá trị nông sản theo hướng minh bạch, bền vững.</p>
                        </div>
                    </div>
                </div>
            </div>
        </NewsContainer>
    )
}

export default Content8