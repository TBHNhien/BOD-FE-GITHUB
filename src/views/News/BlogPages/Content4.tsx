'use client';
import NewsContainer from '@/components/news/NewsContainer';
import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import React from 'react'

const Content4 = () => {
    return (
        <NewsContainer
            bannerImage={appImages.bannr4i.src}
            bannerTitle=''
            bannerTime=''
            bannerRole=''
        >

            <div className='w-full rounded-[8px] mx-auto'>

                <div className='flex flex-col'>
                    <div className='w-full p-4 md:p-8'>
                        <h1
                            className='font-black uppercase text-[20px] leading-[28px] md:text-[36px] md:leading-[40px] tracking-normal text-[#0A0A0A]'
                        >
                            Mebi Group: Hành Trình Từ Chuẩn Mực Đến Hệ Sinh Thái Nông Nghiệp Bền Vững
                        </h1>
                        <div className='flex items-center gap-4 mt-4 md:mt-8'>
                            <div className='flex items-center gap-2'>
                                <Image
                                    src={appImages.iconCalendarDays}
                                    alt='time'
                                    width={20}
                                    height={20}
                                />
                                <span className='text-sm text-[#737373]'>Tháng 8 27, 2025</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <Image
                                    src={appImages.iconUser}
                                    alt='role'
                                    width={20}
                                    height={20}
                                />
                                <span className='text-sm text-[#737373]'>Admin</span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-[#EB5E25]"></div>

                    <div className='p-4 md:p-8'>

                        <div className='flex flex-col w-full gap-8'>

                            <div className='w-full !px-2 !pl-4 md:!pl-6 border-l-4 border-[#EB5E25]'>
                                <p className='text-[20px] font-bold md:leading-[28px] text-[#737373]'>
                                    Năm 2025 đánh dấu cột mốc quan trọng trong hành trình phát triển của hệ sinh thái
                                    Mebi Group khi Mebi Farm lần thứ ba liên tiếp được vinh danh Doanh nghiệp Xanh
                                    TP.HCM. Thành tựu này cho thấy định hướng phát triển bền vững của doanh nghiệp
                                    đang dần được khẳng định.
                                </p>
                            </div>

                            <div className='grid grid-cols-1 md:grid-cols-12 gap-4 w-full'>
                                <div className='md:col-span-5 flex flex-col gap-[12px] w-full'>
                                    <h3 className='text-[18px] md:text-[18px] leading-7 font-bold text-[#0A0A0A]'>
                                        Giữ vững danh hiệu suốt  3 năm
                                    </h3>
                                    <p className='text-[16px] md:text-[16px] font-normal leading-6 md:leading-[24px] text-[#0A0A0A]'>
                                        Việc Mebi Farm ba năm liên tiếp nhận danh hiệu Doanh nghiệp Xanh không chỉ là sự ghi nhận, mà còn thể hiện cam kết lâu dài của doanh nghiệp với sản xuất bền vững.
                                    </p>
                                    <p className='text-[16px] md:text-[16px] font-normal leading-6 md:leading-[24px] text-[#0A0A0A]'>
                                        Từ những ngày đầu hoạt động, Mebi Farm đã lựa chọn con đường phát triển gắn với công nghệ, môi trường và sự minh bạch trong sản xuất, hướng đến mục tiêu tạo ra thực phẩm an toàn cho cộng đồng.
                                    </p>
                                    <p className='text-[16px] md:text-[16px] font-normal leading-6 md:leading-[24px] text-[#0A0A0A]'>
                                        Từ một doanh nghiệp hoạt động trong lĩnh vực nông nghiệp, Mebi Group từng bước mở rộng và định hình chiến lược phát triển dài hạn. Định hướng này không chỉ dừng ở sản xuất mà còn hướng tới xây dựng hệ sinh thái nông nghiệp bền vững.
                                    </p>
                                    <p className='text-[16px] md:text-[16px] font-normal leading-6 md:leading-[24px] text-[#0A0A0A]'>
                                        Doanh nghiệp theo đuổi mô hình Real Farm – Real Food, tập trung vào sản xuất thực phẩm sạch, minh bạch nguồn gốc và áp dụng công nghệ hiện đại trong toàn bộ quy trình.
                                    </p>
                                </div>

                                <div className='md:col-span-7 flex flex-col gap-[12px] w-full shrink-0'>
                                    <div className='relative rounded-[5px] overflow-hidden'>
                                        <Image
                                            src={appImages.newsBannerC36}
                                            alt='Mebi Farm doanh nghiệp xanh'
                                            width={459}
                                            height={538}
                                            className='w-full h-auto object-cover'
                                        />
                                    </div>
                                    <h3 className='text-[18px] leading-7 md:text-[18px] font-bold text-[#0A0A0A]'>
                                        Mebifarm gia nhập cộng đồng xanh
                                    </h3>
                                    <p className='text-[16px] md:text-[16px] font-normal leading-6 md:leading-[24px] text-[#0A0A0A]'>
                                        Việc Mebi Farm lần đầu tham gia và liên tiếp đạt danh hiệu Doanh nghiệp Xanh đã tạo thêm động lực cho doanh nghiệp tiếp tục phát triển mô hình sản xuất bền vững.
                                    </p>
                                    <p className='text-[16px] md:text-[16px] font-normal leading-6 md:leading-[24px] text-[#0A0A0A]'>
                                        Theo đại diện doanh nghiệp, danh hiệu này không chỉ là sự ghi nhận mà còn là cam kết lâu dài trong việc phát triển nông nghiệp theo hướng &quot;từ trang trại đến bàn ăn&quot;, đảm bảo chất lượng sản phẩm và minh bạch nguồn gốc.
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className='flex flex-col pt-6 gap-[12px] w-full'>
                            <div className='w-full md:w-[850px] rounded-[5px] overflow-hidden'>
                                <Image
                                    src={appImages.newsBannerC34}
                                    alt='Sản phẩm thực phẩm sạch'
                                    width={850}
                                    height={506}
                                    className='w-full h-auto object-cover rounded-[5px]'
                                />
                            </div>
                        </div>

                        <div className='flex flex-col gap-[12px] mt-4 w-full'>
                            <h3 className='text-[18px] md:text-[18px] leading-7 font-bold text-[#0A0A0A]'>
                                Điểm chung
                            </h3>
                            <p className='text-[16px] md:text-[16px] font-normal leading-6 md:leading-[24px] text-[#0A0A0A]'>
                                Điểm chung xuyên suốt giữa Mebipha và Mebi Farm là cách tiếp cận phát triển bền vững không tách rời trách nhiệm xã hội, bảo vệ môi trường và mang lại giá trị lâu dài cho cộng đồng chăn nuôi. Đây cũng là cách doanh nghiệp từng bước lan tỏa tư duy “làm nông nghiệp có trách nhiệm” trong bối cảnh ngành đang đứng trước yêu cầu chuyển đổi mạnh mẽ.
                            </p>
                            <p className='text-[16px] md:text-[16px] font-normal leading-4 md:leading-[24px] text-[#0A0A0A]'>
                                Trong chiến lược phát triển giai đoạn tới, Mebipha xác định tiếp tục đầu tư chiều sâu vào khoa học – công nghệ, quản trị và con người, lấy ESG làm khung tham chiếu cho mọi hoạt động. Với Mebi Farm, mục tiêu không chỉ là mở rộng quy mô, mà là hoàn thiện mô hình nông nghiệp xanh, tuần hoàn và bền vững, đủ sức trở thành hình mẫu tham chiếu cho ngành.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </NewsContainer>
    )
}

export default Content4