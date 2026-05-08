"use client";
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content20 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 20);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.bannr20i.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Khởi công xây dựng trạm trộn thức ăn chăn nuôi Mebi Farm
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

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex flex-col gap-4 text-justify">
            <p className="text-base font-bold leading-6 text-[#0A0A0A] md:text-lg md:leading-7">
              Bình Thuận, ngày 22/12 - Công ty CP Mebi Farm đã chính thức khởi
              công xây dựng Trạm trộn thức ăn chăn nuôi tại Khu chăn nuôi gà đẻ
              trứng công nghệ cao Mebi Farm (xã Tân Thắng, huyện Hàm Tân, Bình
              Thuận). Đây là hạng mục then chốt trong hệ sinh thái của Mebi
              Farm, đóng vai trò quyết định trực tiếp đến chất lượng và giá trị
              dinh dưỡng của sản phẩm trứng đầu ra.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trạm trộn có quy mô diện tích hơn 10.000 m2, được triển khai bởi
              các nhà thầu uy tín bao gồm Mekocons, Vietcotek và Công ty Thép
              Nguyên Khang.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Công trình được thiết kế nhằm đáp ứng năng suất cung cấp thức ăn
              tối ưu cho đàn gà quy mô lớn, lên tới 1,2 triệu con gà đẻ và
              400.000 con gà hậu bị.
            </p>
          </div>

          <div>
            <Image
              src={appImages.bannr201}
              alt="khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm - hinh 1"
              className="rounded-[8px] object-cover"
            />
          </div>

          <div className="rounded-[8px] bg-[#FFF8F5] p-4">
            <div className="mx-auto">
              <h3 className="mb-4 text-center text-xs font-bold uppercase leading-4 text-[#EB5E25] md:text-lg md:leading-7">
                Quy mô đầu tư cho một hệ thống vận hành lớn
              </h3>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                <div className="flex flex-col items-center justify-center  gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    10.000m²
                  </span>
                  <p className="text-center text-xs leading-4 text-[#0A0A0A] md:text-sm md:leading-5">
                    Diện tích trạm trộn
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center  gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    1,2 Triệu+
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    Gà đẻ trứng
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center  gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    400.000+
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    Gà hậu bị
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center  gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    197 Triệu+
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    Quả trứng mỗi năm
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center  gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    120.000+
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    Quả trứng mỗi giờ
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center  gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    7.300 Tấn
                  </span>
                  <p className="text-center text-xs text-[#4A4A4A] md:text-sm md:leading-5">
                    Phân hữu cơ mỗi năm
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:border-l-4 border-l-2 border-[#EB5E25] md:p-0 p-4 md:pl-6">
            <p className="text-base font-bold leading-6  text-[#EB5E25] md:text-2xl md:leading-8 text-justify">
              Trang trại Mebi Farm được đầu tư bài bản theo mô hình nông nghiệp
              thông minh. Hệ thống chuồng trại vận hành hoàn toàn tự động, kết
              nối đồng bộ với các phân khu công năng khác để tạo nên một chuỗi
              sản xuất khép kín. Quy trình này cho phép kiểm soát nghiêm ngặt từ
              nguồn nguyên liệu đầu vào cho đến khâu hoàn thiện thành phẩm cuối
              cùng.
            </p>
          </div>

          <div>
            <Image
              src={appImages.bannr202}
              alt="khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm - hinh 2"
              className="rounded-[8px] object-cover"
            />
          </div>

          <div className="flex gap-3">
            <Image
              src={appImages.iconHoac}
              alt="khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm - hinh 2"
              width={16}
              height={16}
              className="h-[16px] w-[16px] flex-shrink-0"
            />
            <div className="gap-2 md:gap-4">
              <p className="text-sm font-normal leading-5 md:text-base md:leading-6">
                Đặc biệt, việc đưa trạm trộn vào vận hành sẽ giúp Mebi Farm chủ
                động xây dựng các công thức dinh dưỡng chuyên biệt, từ đó tạo ra
                danh mục sản phẩm đa dạng như: trứng gà Omega-3, DHA, trứng thảo
                dược, hay các dòng trứng dành riêng cho trẻ em và người chơi thể
                thao. Quan trọng hơn hết, trạm trộn giúp đảm bảo tiêu chuẩn vàng
                cho sản phẩm: không kháng sinh, không hormone tăng trưởng và
                tuyệt đối không chất cấm, mang lại sự an tâm tuyệt đối cho người
                tiêu dùng.
              </p>
              <p className="md:mt-4 mt-2 text-sm font-normal italic leading-5 md:text-base md:leading-6">
                Theo ông Huỳnh Công Tuấn – Chủ tịch HĐQT Mebi Farm
              </p>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content20
