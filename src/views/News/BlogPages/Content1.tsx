'use client'

import React, { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { appImages } from '@/constants/appInfo'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'

import Breadcrumb from '@/components/layout/breadcrumb'
import BannerNews from '@/components/news/components/BannerNews'
import NewsContainer from '@/components/news/NewsContainer'

import { News_Mocks } from '../data'

const Content1 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.newsBanner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div>
        <h1 className="text-[40px] font-black">
          VCCI ĐỒNG BẰNG SÔNG CỬU LONG THĂM VÀ LÀM VIỆC TẠI MEBI FARM
        </h1>
        <div className="flex items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={20}
              height={20}
            />
            <span className="text-sm text-[#737373]">Tháng 8 27, 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <Image src={appImages.iconUser} alt="role" width={20} height={20} />
            <span className="text-sm text-[#737373]">Admin</span>
          </div>
        </div>

        {/* container 1 */}
        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] py-4">
          <Image
            src={appImages.blog1Container1.src}
            alt="VCCI đồng bằnd sông Cửu Long"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4 md:max-h-[196px] md:pl-6">
          <p className="text-[20px] font-bold leading-[22px] text-[#737373] md:text-[20px] md:leading-[28px]">
            “VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm: Kết
            Nối Cộng Đồng Doanh Nghiệp – Thúc Đẩy Nông Nghiệp Xanh Và Minh
            Bạch.”
          </p>
        </div>

        <div className="flex w-full py-4">
          <p className="text-[14px] font-normal leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
            Tiếp và làm việc với đoàn có ông Huỳnh Công Tuấn – Chủ tịch HĐQT
            Công ty Cổ phần Mebi Farm; bà Lâm Thúy Ái – Tổng Giám đốc Công ty
            cùng Ban điều hành, Khẳng định vai trò của doanh nghiệp trong hệ
            sinh thái kinh tế vùng, VCCI ĐBSCL là tổ chức đại diện cho cộng đồng
            doanh nghiệp khu vực, đóng vai trò cầu nối giữa doanh nghiệp – chính
            quyền – thị trường, góp phần thúc đẩy cải thiện môi trường kinh
            doanh và nâng cao năng lực cạnh tranh của vùng Đồng bằng sông Cửu
            Long.
          </p>
        </div>

        {/* container 2 */}
        <div className="flex flex-col gap-8 py-6 md:flex-row md:items-center">
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] md:w-[428px]">
            <Image
              src={appImages.blog1Container2}
              alt="Công ty cùng Ban điều hành"
              width={428}
              height={300}
              className="h-[300px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <p className="text-sm leading-[22px] text-[#0A0A0A] md:text-base md:leading-6">
              Chuyến thăm và làm việc tại Mebi Farm thể hiện sự quan tâm của
              VCCI ĐBSCL đối với các mô hình nông nghiệp công nghệ cao, sản xuất
              minh bạch và phát triển theo định hướng kinh tế xanh – tuần hoàn.
              Ông Nguyễn Phương Lam đánh giá cao tinh thần đầu tư bài bản, tư
              duy quản trị hiện đại và định hướng phát triển bền vững của Mebi
              Farm, đặc biệt trong bối cảnh nông nghiệp Việt Nam đang đứng trước
              yêu cầu chuyển đổi xanh, nâng cao tiêu chuẩn và hội nhập sâu vào
              chuỗi giá trị toàn cầu.
            </p>
          </div>
        </div>

        {/* container 3 */}
        <div className="flex flex-col gap-8 py-6 md:flex-row md:items-center">
          <div className="flex flex-col">
            <p className="text-sm leading-[22px] text-[#0A0A0A] md:text-base md:leading-6">
              Giới thiệu mô hình nông nghiệp công nghệ cao – quản trị minh bạch
              Tại buổi làm việc, bà Lâm Thúy Ái đã trực tiếp giới thiệu với đoàn
              công tác về: Mô hình trang trại công nghệ cao vận hành theo chuỗi
              khép kín Hệ thống quản lý chất lượng và an toàn sinh học nghiêm
              ngặt Ứng dụng chuyển đổi số trong kiểm soát dữ liệu sản xuất theo
              thời gian thực định hướng phát triển thương hiệu trứng gà hồng
              Pinky theo tiêu chuẩn minh bạch và truy xuất nguồn gốc Bà Lâm Thúy
              Ái nhấn mạnh: Mebi Farm phát triển dựa trên nền tảng quản trị
              chuẩn mực, lấy chất lượng và tính minh bạch làm trung tâm, xem đây
              là điều kiện tiên quyết để xây dựng niềm tin thị trường và nâng
              cao giá trị nông sản Việt.
            </p>
          </div>
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] md:w-[428px]">
            <Image
              src={appImages.blog1Container1}
              alt="Giới thiệu mô hình nông nghiệp công nghệ cao"
              width={428}
              height={300}
              className="h-[300px] w-full object-cover"
            />
          </div>
        </div>

        {/* container 4 */}
        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] py-6">
          <Image
            src={appImages.blog1Container3}
            alt="Tham quan xưởng trứng"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* container 5 */}
        <div className="flex flex-col gap-8 py-6 md:flex-row md:items-center">
          <div className="flex flex-col">
            <p className="text-sm leading-[22px] text-[#0A0A0A] md:text-base md:leading-6">
              Chuyến làm việc không chỉ là hoạt động tham quan doanh nghiệp, mà
              còn mở ra cơ hội hợp tác, kết nối và lan tỏa các mô hình sản xuất
              nông nghiệp tiên tiến, góp phần nâng cao hình ảnh doanh nghiệp
              Việt Nam trong tiến trình hội nhập. Sự hiện diện và đánh giá tích
              cực từ lãnh đạo VCCI ĐBSCL là sự ghi nhận đối với những nỗ lực đầu
              tư nghiêm túc, tầm nhìn dài hạn và cam kết phát triển bền vững của
              Mebi Farm. Buổi làm việc kết thúc trong tinh thần hợp tác và đồng
              hành, hướng đến mục tiêu chung: xây dựng cộng đồng doanh nghiệp
              năng động, minh bạch và có trách nhiệm với xã hội.
            </p>
          </div>
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] md:w-[578px]">
            <Image
              src={appImages.blog1Container1}
              alt="Cơ hội hợp tác"
              width={578}
              height={384}
              className="h-[384px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content1
