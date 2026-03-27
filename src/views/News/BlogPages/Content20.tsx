'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content20 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannr20i.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className="flex flex-col gap-6">
        <h1 className="text-[36px] font-black uppercase leading-[49px] text-[#0A0A0A]">
          Khởi công xây dựng trạm trộn thức ăn chăn nuôi Mebi Farm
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

        <div className="flex flex-1 flex-col gap-[12px] border-t border-[#E5E5E5] pt-6">
          <p className="font-bold leading-[24px] text-[#0A0A0A] text-[18x]">
            Ngày 22/12, Công ty CP Mebi Farm đã tổ chức lễ khởi công xây dựng
            trạm trộn thức ăn chăn nuôi tại khu chăn nuôi gà đẻ trứng công nghệ
            cao Mebi Farm tại xã Tân Thắng, huyện Hàm Tân, Bình Thuận.
          </p>
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
            Trạm trộn thức ăn là hạng mục quan trọng của khu chăn nuôi gà đẻ
            trứng công nghệ cao Mebi Farm, quyết định đến chất lượng đầu ra của
            sản phẩm trứng gà.
            <br />
            Trạm trôn có diện tích trên 10.000m2 do các nhà thầu là Công ty
            Mekocons, Vietcotek và Công ty thép Nguyên Khang thực hiện nhằm đáp
            ứng được yêu cầu cung cấp thức ăn cho 1,2 triệu gà đẻ và 400 ngàn gà
            hậu bị.
          </p>
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]"></p>
        </div>

        <div>
          <Image
            src={appImages.bannr201}
            alt="Mebi Farm tại sự kiện"
            className="h-[506px] w-full rounded-[8px] object-cover"
          />
        </div>

        <div className=" rounded-[8px] bg-[#FFF8F5] p-4">
          <div className="mx-auto">
            <h3 className="mb-6 text-center text-base font-bold uppercase text-[#EB5E25] md:text-lg">
              Quy mô đầu tư cho một hệ thống vận hành lớn
            </h3>

            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white px-4 py-3">
                <span className="text-2xl font-bold text-[#EB5E25]">
                  10.000m²
                </span>
                <p className="mt-1 text-center text-sm text-[#0A0A0A]">
                  Diện tích trạm trộn
                </p>
              </div>
        
              <div className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white px-4 py-3">
                <span className="text-2xl font-bold text-[#EB5E25]">
                  1,2 Triệu+
                </span>
                <p className="mt-1 text-center text-sm text-[#0A0A0A]">
                  Gà đẻ trứng
                </p>
              </div>

              <div className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white px-4 py-3">
                <span className="text-2xl font-bold text-[#EB5E25]">
                  400.000+
                </span>
                <p className="mt-1 text-center text-sm text-[#0A0A0A]">
                  Gà hậu bị
                </p>
              </div>

              <div className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white px-4 py-3">
                <span className="text-2xl font-bold text-[#EB5E25]">
                  197 Triệu+
                </span>
                <p className="mt-1 text-center text-sm text-[#0A0A0A]">
                  Quả trứng mỗi năm
                </p>
              </div>

              <div className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white px-4 py-3">
                <span className="text-2xl font-bold text-[#EB5E25]">
                  120.000+
                </span>
                <p className="mt-1 text-center text-sm text-[#0A0A0A]">
                  Quả trứng mỗi giờ
                </p>
              </div>

              <div className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white px-4 py-3">
                <span className="text-2xl font-bold text-[#EB5E25]">
                  7.300 Tấn
                </span>
                <p className="mt-1 text-center text-sm text-[#4A4A4A]">
                  Phân hữu cơ mỗi năm
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full border-l-4 border-[#EB5E25] !px-2 !pl-4 md:max-h-[196px] md:!pl-6">
          <p className="text-[20px] font-normal leading-[22px] text-[#0A0A0A] md:text-[20px] md:leading-[28px]">
            Trang trại gà đẻ trứng công nghệ cao Mebi Farm được đầu tư theo mô
            hình công nghệ cao, hệ thống chuồng trại được thiết kế hoàn toàn tự
            động, có kết nối với các hệ thống công năng khác tạo nên chuỗi chăn
            nuôi và sản xuất theo quy trình khép kín tạo ra sản phẩm chất lượng
            cao. Sản phẩm được kiểm soát chặt chẽ từ nguồn nguyên liệu đầu vào
            cho đến khâu hoàn thiện sản phẩm đầu ra. dùng.
          </p>
        </div>

        <div>
          <Image
            src={appImages.bannr202}
            alt="Mebi Farm tại sự kiện"
            className="object-fit h-[506px] w-full rounded-[8px]"
          />
        </div>

        <div className="flex gap-3">
          <Image
            src={appImages.iconHoac}
            alt="quote"
            width={16}
            height={16}
            className="h-[16px] w-[16px] flex-shrink-0"
          />
          <div className="gap-[10px] pl-1 pb-4">
            <p className="regular text-[16px] font-normal leading-[24px] text-[#737373]">
              Trạm trộn thức ăn này sẽ góp phần tạo ra nhiều sản phẩm thức ăn
              khác nhau từ đó sẽ sản xuất ra nhiều loại trứng khác nhau như:
              trứng gà Omega3, DHA, trứng gà thảo dược, trứng phục vụ cho người
              chơi thể thao, cho trẻ em…, đồng thời kiểm soát được quả trứng
              không kháng sinh, không hoocmon tăng trưởng và không chất cấm.
            </p>
            <p className="mt-3 text-[16px] font-normal italic leading-[24px] text-[#0A0A0A]">
              Theo ông Huỳnh Công Tuấn – Chủ tịch HĐQT Mebi Farm
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content20
