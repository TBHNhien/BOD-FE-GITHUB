"use client";
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content18 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 18);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.blog18Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
        <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[32px] md:leading-10">
          Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao
        </h1>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={20}
              height={20}
              className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
            />
            <span className="text-xs md:text-sm text-[#737373]">Tháng 8 27, 2025</span>
          </div>
          <div className="flex items-center gap-1">
            <Image 
              src={appImages.iconUser} 
              alt="role"
              width={20}
              height={20}
              className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
            />
            <span className="text-xs md:text-sm text-[#737373]">Admin</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
        <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4 md:max-h-[196px] md:pl-6">
          <p className="text-lg font-bold leading-7 text-[#EB5E25] md:text-[20px] md:leading-7">
            Ngày 17-1, Công ty cổ phần Mebi Farm khánh thành khu chăn nuôi gà đẻ
            trứng công nghệ cao tại thôn Hiệp Hòa, xã Tân Thắng, huyện Hàm Tân,
            tỉnh Bình Thuận.
          </p>
        </div>

        {/* container 1 */}
        <div className='flex flex-col gap-4'>
          <div className="rounded-5px] relative w-full shrink-0 overflow-hidden">
            <Image
              src={appImages.blog18Container1.src}
              alt="Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao - Hình 1"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
          </div>

          <p className="text-sm leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Khu chăn nuôi gà đẻ trứng công nghệ cao được khởi công từ năm 2021,
            trên diện tích hơn 70 ha, được quy hoạch bài bản, đồng bộ từ hệ
            thống giao thông, xử lý nước thải, xử lý môi trường, đến điện năng
            lượng tái tạo, bảo đảm đáp ứng các tiêu chuẩn xanh và ESG (Môi
            trường – Xã hội – Quản lý vận hành) mới nhất.
          </p>
        </div>

        <div className="w-full overflow-hidden border-l-2 border-[#EB5E25] p-4 md:px-8">
          <p className="text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
            Mục tiêu của dự án là hướng tới việc cung cấp những quả trứng đạt
            tiêu chuẩn cao nhất về dinh dưỡng, an toàn và truy xuất nguồn gốc. -
            Ông Huỳnh Công Tuấn, Chủ tịch HĐQT Mebi Farm.
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
          <Image
            src={appImages.blog18Container2}
            alt="Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao - Hình 2"
            fill
            priority
          />
        </div>
        <div className="flex flex-col gap-2 md:gap-4 md:border-b-4 md:border-[#EB5E25] md:pb-8">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Dự án được Mebi Farm đầu tư với quy mô 1,2 triệu gà đẻ trứng và
            400.000 gà hậu bị, ứng dụng công nghệ cao. Hệ thống chuồng gà được
            thiết kế và vận hành hoàn toàn tự động, kết nối đồng bộ với các hệ
            thống công năng khác, tạo nên chuỗi sản xuất khép kín và sản phẩm
            chất lượng cao. Toàn bộ quy trình được truy xuất nguồn gốc chặt chẽ,
            từ nguyên liệu đầu vào đến khâu hoàn thiện sản phẩm.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Khu vực chăn nuôi gồm 2 khu riêng biệt: khu nuôi gà mái giai đoạn
            hậu bị và khu nuôi gà giai đoạn đẻ trứng thương phẩm. Ngoài ra, một
            khu sơ chế, phân loại và đóng gói trứng được trang bị hệ thống máy
            móc tự động, kết nối liên hoàn với khu chuồng gà. Hệ thống thu gom
            phân tự động chuyển phân gà tươi thành phân hữu cơ theo công nghệ
            COMPO Nhật Bản.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container3}
                alt="Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao - Hình 3"
                fill
                priority
              />
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container4}
                alt="Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao - Hình 4"
                fill
                priority
              />
            </div>
          </div>
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container5}
                alt="Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao - Hình 5"
                fill
                priority
              />
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container6}
                alt="Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao - Hình 6"
                fill
                priority
              />
            </div>
          </div>
        </div>
        <div className="">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Sau lễ khánh thành, khu chăn nuôi sẽ được khử trùng trước khi đón gà
            hậu bị 1 ngày tuổi. “Trong hơn 4 tháng, những quả trứng đầu tiên sẽ
            đến tay người tiêu dùng. Đây là khởi đầu cho hành trình thực phẩm
            sạch, an toàn của Mebi Farm” – ông Tuấn giới thiệu.
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content18
