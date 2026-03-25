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
      bannerImage={appImages.bannr1.src}
      bannerTitle=""
      // bannerTime=''
      // bannerRole=''
    >
      <div className="mx-auto w-full max-w-[921px] rounded-[8px] pb-[96px]">
        <div className="flex flex-col gap-4 p-4 px-0 pt-0 ">
          <div className="flex flex-col gap-6">
            <h1 className="text-[40px] font-black uppercase leading-[55px] text-[#0A0A0A]">
              VCCI ĐỒNG BẰNG SÔNG CỬU LONG THĂM VÀ LÀM VIỆC TẠI MEBI FARM
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Image
                  src={appImages.iconCalendarDays}
                  alt="time"
                  width={24}
                  height={24}
                />
                <span className="text-sm text-[#737373]">Tháng 8 27, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src={appImages.iconUser}
                  alt="role"
                  width={24}
                  height={24}
                />
                <span className="text-sm text-[#737373]">Admin</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-[48px] pt-4">
          <div className="w-full overflow-hidden rounded-[5px] md:w-full">
            <Image
              src={appImages.bannr2}
              alt="Sản phẩm thực phẩm sạch"
              width={850}
              height={506}
              className="h-auto w-full rounded-[5px] object-cover"
            />
          </div>
          <div className="w-full border-l-4 border-[#EB5E25] !px-2 !pl-4 md:max-h-[196px] md:!pl-6">
            <p className="text-[20px] font-bold leading-[22px] text-[#737373] md:text-[20px] md:leading-[28px]">
              “VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm: Kết
              Nối Cộng Đồng Doanh Nghiệp – Thúc Đẩy Nông Nghiệp Xanh Và Minh
              Bạch.”
            </p>
          </div>
          <div className="flex w-full flex-col gap-[32px]">
            <p className="font-normal leading-[22px] text-[#0A0A0A] text-[16x] md:text-[16px] md:leading-[24px]">
              Tiếp và làm việc với đoàn có ông Huỳnh Công Tuấn – Chủ tịch HĐQT
              Công ty Cổ phần Mebi Farm; bà Lâm Thúy Ái – Tổng Giám đốc Công ty
              cùng Ban điều hành, Khẳng định vai trò của doanh nghiệp trong hệ
              sinh thái kinh tế vùng, VCCI ĐBSCL là tổ chức đại diện cho cộng
              đồng doanh nghiệp khu vực, đóng vai trò cầu nối giữa doanh nghiệp
              – chính quyền – thị trường, góp phần thúc đẩy cải thiện môi trường
              kinh doanh và nâng cao năng lực cạnh tranh của vùng Đồng bằng sông
              Cửu Long.
            </p>
          </div>
          <div className="flex w-full flex-col gap-[32px] md:flex-row">
            <div className="flex flex-1 flex-col gap-[12px]">
              <Image
                src={appImages.bannr3}
                alt=""
                width={428.5}
                height={300}
                className="h-[300px] w-[428.5px] rounded-[8px] object-cover"
              />
            </div>

            <div className="relative flex h-[300px] w-[428.5px]   shrink-0 items-center overflow-hidden rounded-[8px]">
              <p className="text-[14px] font-normal leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
                Chuyến thăm và làm việc tại Mebi Farm thể hiện sự quan tâm của
                VCCI ĐBSCL đối với các mô hình nông nghiệp công nghệ cao, sản
                xuất minh bạch và phát triển theo định hướng kinh tế xanh – tuần
                hoàn. Ông Nguyễn Phương Lam đánh giá cao tinh thần đầu tư bài
                bản, tư duy quản trị hiện đại và định hướng phát triển bền vững
                của Mebi Farm, đặc biệt trong bối cảnh nông nghiệp Việt Nam đang
                đứng trước yêu cầu chuyển đổi xanh, nâng cao tiêu chuẩn và hội
                nhập sâu vào chuỗi giá trị toàn cầu.
              </p>
            </div>
          </div>
          <div className="flex !h-[334px] w-full flex-col gap-[32px] md:flex-row">
            <div className="flex flex-1 flex-col gap-[32px] text-[18px] leading-[24px]">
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
            </div>

            <div className="relative flex h-[300px] w-[428.5px]   shrink-0 items-center overflow-hidden rounded-[8px]">
              <Image
                src={appImages.bannr4}
                alt=""
                width={428.5}
                height={300}
                className="h-[300px] w-[428.5px] rounded-[8px] object-cover"
              />
            </div>
          </div>
          <div className="w-full overflow-hidden rounded-[5px] md:w-full">
            <Image
              src={appImages.bannr5}
              alt="Sản phẩm thực phẩm sạch"
              width={850}
              height={506}
              className="h-auto w-full rounded-[5px] object-cover"
            />
          </div>
          <div className="flex !h-[334px] w-full flex-col gap-[32px] md:flex-row">
            <div className="flex !w-[279px] flex-1 flex-col gap-[32px] text-base">
              Chuyến làm việc không chỉ là hoạt động tham quan doanh nghiệp, mà
              còn mở ra cơ hội hợp tác, kết nối và lan tỏa các mô hình sản xuất
              nông nghiệp tiên tiến, góp phần nâng cao hình ảnh doanh nghiệp
              Việt Nam trong tiến trình hội nhập. Sự hiện diện và đánh giá tích
              cực từ lãnh đạo VCCI ĐBSCL là sự ghi nhận đối với những nỗ lực đầu
              tư nghiêm túc, tầm nhìn dài hạn và cam kết phát triển bền vững của
              Mebi Farm. Buổi làm việc kết thúc trong tinh thần hợp tác và đồng
              hành, hướng đến mục tiêu chung: xây dựng cộng đồng doanh nghiệp
              năng động, minh bạch và có trách nhiệm với xã hội.
            </div>

            <div className="relative flex h-[384px] w-[578px] shrink-0 items-center overflow-hidden rounded-[8px]">
              <Image
                src={appImages.bannr4}
                alt=""
                width={578}
                height={384}
                className="h-[384px] w-[578px] rounded-[8px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content1
