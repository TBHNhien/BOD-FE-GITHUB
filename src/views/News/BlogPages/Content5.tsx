'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content5 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog5.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className="flex flex-col gap-6 p-4 md:p-8">
        <h1 className="font-black uppercase ltext-[20px] leading-[28px] md:text-[36px] md:leading-[40px] text-[#0A0A0A]">
          MEBI FARM ĐƯỢC VINH DANH DOANH NGHIỆP XANH TP. HCM 2025 – KHẲNG ĐỊNH
          GIÁ TRỊ “REAL FARM – REAL FOOD” VÌ CỘNG ĐỒNG BỀN VỮNG
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={24}
              height={24}
            />
            <span className="text-sm leading-5 text-[#737373]">
              Tháng 8 27, 2025
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Image src={appImages.iconUser} alt="role" width={24} height={24} />
            <span className="text-sm leading-5 text-[#737373]">Admin</span>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EB5E25]"></div>

       <div className="flex flex-col p-4 md:p-8 gap-8">
            <div className='flex flex-col gap-2'>
                <div className="w-full border-l-4  border-[#EB5E25] pl-6">
                    <p className="text-[20px] font-bold leading-7 text-[#737373]">
                        Lần đầu tiên tham dự Giải thưởng Doanh nghiệp Xanh TP.HCM, Mebi Farm
                        đã vinh dự được xướng tên trong danh sách các doanh nghiệp tiêu biểu
                        năm 2025. Sự ghi nhận này đánh dấu một cột mốc quan trọng, đồng thời
                        khẳng định con đường mà Mebi Farm đã và đang theo đuổi: phát triển
                        nông nghiệp dựa trên giá trị cốt lõi “Real Farm – Real Food”, lấy sự
                        minh bạch, an toàn và bền vững làm nền tảng.
                    </p>
                </div>

                <p className='text-[#737373] leading-6 font-normal'>Real Farm – làm nông nghiệp thật, từ gốc rễ</p>
                <p>Ngay từ khi hình thành, Mebi Farm xác định xây dựng một mô hình trang trại “thật” theo đúng nghĩa: đầu tư bài bản, kiểm soát chặt chẽ từ con giống, môi trường chăn nuôi, dinh dưỡng đến quản lý vận hành. Trang trại được quy hoạch theo hướng công nghệ cao, xanh – tuần hoàn – khép kín, áp dụng các tiêu chuẩn nghiêm ngặt về an toàn sinh học, môi trường và phúc lợi vật nuôi.</p>
                <p>Với Mebi Farm, “Real Farm” không chỉ là quy mô hay công nghệ, mà là thái độ làm nghề tử tế, tôn trọng tự nhiên và tuân thủ chuẩn mực trong từng khâu sản xuất.</p>
            </div>

            <div className='flex flex-col gap-[32px]'>
                <div className='flex gap-[32px] items-center'>
                    <div className='w-[450px] flex flex-col items-center gap-3'>
                        <div className='flex flex-col gap-3'>
                            <h3 className='text-[18px] leading-7 font-bold'>Real Food – thực phẩm thật cho sức khỏe cộng đồng</h3>
                            <p>Từ nền tảng trang trại thật, Mebi Farm hướng tới tạo ra “Real Food” – thực phẩm có nguồn gốc rõ ràng, chất lượng được kiểm soát và an toàn cao, tiêu biểu như trứng Pinky Egg, đáp ứng nhu cầu dinh dưỡng sạch và gắn với sức khỏe cộng đồng.</p>
                        </div>
                        <div className='flex flex-col gap-3'>
                            <h3 className='text-[18px] leading-7 font-bold'>Real Food – thực phẩm thật cho sức khỏe cộng đồng</h3>
                            <p>Từ nền tảng trang trại thật, Mebi Farm hướng tới tạo ra “Real Food” – thực phẩm có nguồn gốc rõ ràng, chất lượng được kiểm soát và an toàn cao, tiêu biểu như trứng Pinky Egg, đáp ứng nhu cầu dinh dưỡng sạch và gắn với sức khỏe cộng đồng.</p>
                        </div>
                    </div>

                    <Image
                        src={appImages.interviewBlog51}
                        alt="Mebi Farm tại sự kiện"
                        className="flex-1 h-[260px] rounded-[8px] object-cover"
                    />
                </div>

                <div className='flex flex-col gap-3'>
                    <p>Việc được vinh danh ngay trong lần đầu tham dự Giải thưởng Doanh nghiệp Xanh TP.HCM không phải là đích đến, mà là điểm khởi đầu cho một hành trình dài hơn. Mebi Farm xác định tiếp tục kiên định với triết lý “Real Farm – Real Food”, đầu tư chiều sâu vào công nghệ, quản trị và con người, hướng tới mục tiêu phát triển bền vững cho cộng đồng và các thế hệ tương lai.</p>
                    <p>Từ một trang trại được xây dựng bằng niềm tin và chuẩn mực, Mebi Farm đang từng bước chứng minh rằng nông nghiệp xanh không chỉ là xu hướng, mà là con đường tất yếu để bảo vệ sức khỏe cộng đồng và kiến tạo tương lai bền vững cho Việt Nam.</p>
                    <Image
                        src={appImages.interviewBlog52}
                        alt="Mebi Farm tại sự kiện"
                        className="h-[506px] rounded-[8px] object-cover"
                    />
                </div>
            </div>
        </div>
    </NewsContainer>
  )
}

export default Content5
