"use client";
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data';
import { getRandomBlogs } from '@/lib/helper';

const Content10 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 10);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog10.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-xl font-[700] leading-7 text-[#0A0A0A] md:text-[32px] md:font-extrabold md:leading-10">
            Mebi Farm khẳng định vị thế tiên phong trong quản lý an toàn thực
            phẩm ngành trứng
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
          <div className="flex flex-col gap-4">
            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              TP.HCM, ngày 08/10/2025 - Trong khuôn khổ Triển lãm quốc tế
              Vietstock 2025, ông Nguyễn Văn Ngà - Phó Tổng Giám đốc Mebi Farm -
              sẽ có buổi chia sẻ chuyên đề về chủ đề “Quản lý an toàn thực phẩm
              trong sản xuất trứng” vào lúc 14h00 đến 14h30.
            </p>
            <Image
              src={appImages.image3Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />

            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              Sự kiện hứa hẹn thu hút sự quan tâm đặc biệt từ giới chuyên môn,
              các doanh nghiệp và cơ quan quản lý trong ngành chăn nuôi - thực
              phẩm.
            </p>

            <Image
              src={appImages.image1Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />

            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              Hiện nay, ông Nguyễn Văn Ngà đang trực tiếp điều hành hệ thống
              trang trại gà đẻ công nghệ cao Mebi Farm với quy mô lên tới 1,2
              triệu con gà đẻ và 400.000 con gà hậu bị. Mỗi ngày, hệ thống cung
              ứng ra thị trường trung bình hơn 1 triệu quả trứng sạch, đạt tiêu
              chuẩn Nhật Bản.
            </p>

            <Image
              src={appImages.image4Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />

            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              Đây là một trong những mô hình chăn nuôi khép kín, tự động hóa
              toàn diện và có khả năng truy xuất nguồn gốc cùng quy trình kiểm
              soát chất lượng nghiêm ngặt hàng đầu Việt Nam.{' '}
            </p>
          </div>

          <div>
            <Image
              src={appImages.image2Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col gap-2 md:gap-4">
            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              Trong 30 phút chia sẻ, ông Ngà sẽ tập trung vào 4 nội dung cốt lõi
              về chuỗi quản lý an toàn thực phẩm (ATTP) tại Mebi Farm:
            </p>

            <ul className="flex flex-col">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    Thế nào là thực phẩm an toàn?
                  </p>
                  <p className="leading-[24px]">
                    Phân tích các yếu tố then chốt và nhận diện các mối nguy
                    trong chuỗi sản xuất nông nghiệp.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    Quản lý ATTP tại nông trại Mebi Farm
                  </p>
                  <p className="leading-[24px]">
                    Giới thiệu quy trình chăn nuôi khép kín công nghệ cao, kiểm
                    soát chặt chẽ từ con giống, thức ăn đến môi trường sống.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    Quản lý ATTP tại nhà máy xử lý và đóng gói trứng
                  </p>
                  <p className="leading-[24px]">
                    Trình bày quy trình thu hoạch, phân loại và đóng gói đạt
                    chuẩn ISO, HACCP cùng các tiêu chí kiểm định nghiêm ngặt.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    Khuyến nghị bảo quản, vận chuyển và sử dụng
                  </p>
                  <p className="leading-[24px]">
                    Hướng dẫn thực tiễn nhằm duy trì chất lượng trứng tối ưu từ
                    nhà máy đến tay người tiêu dùng.
                  </p>
                </div>
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sự kiện là minh chứng cho cam kết của Mebi Farm trong việc bảo vệ
              sức khỏe cộng đồng, đồng thời khẳng định vị thế tiên phong thúc
              đẩy nền nông nghiệp sạch, trách nhiệm và bền vững tại Việt Nam.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-lg leading-7 font-bold uppercase text-[#EB5E25] md:text-2xl md:leading-8">
              THÔNG TIN VỀ BUỔI CHIA SẺ
            </h3>

            <ul className="flex flex-col gap-2">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="text-sm font-normal leading-5 md:text-[16px] md:leading-[24px]">
                  <span className="font-bold text-[#EB5E25]">Thời gian:</span>{' '}
                  <span className="font-bold">
                    14h00 – 14h30, ngày 08/10/2025
                  </span>
                </p>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="text-sm font-normal leading-5 md:text-[16px] md:leading-[24px]">
                  <span className="font-bold text-[#EB5E25]">Địa điểm: </span>
                  <span className="font-bold">
                    Trung tâm Hội chợ và Triển lãm Sài Gòn (SECC) - 799 Nguyễn
                    Văn Linh, P. Tân Phú, Q.7, TP. Hồ Chí Minh
                  </span>
                </p>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="text-sm font-normal leading-5 md:text-[16px] md:leading-[24px]">
                  <span className="font-bold text-[#EB5E25]">Khu vực: </span>
                  <span className="font-bold">
                    Nhà A – EGGCELLENT THEATRE, gian hàng A.M14
                  </span>
                </p>
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặc biệt, tại gian hàng trưng bày, khách tham quan sẽ có cơ hội
              trải nghiệm miễn phí trứng gà thuần chay Pinky Egg. Đây là sản
              phẩm lần đầu tiên ra mắt tại Vietstock, đánh dấu bước tiến mới
              trong xu hướng thực phẩm xanh vì sức khỏe và môi trường.
            </p>

            <div>
              <p className="flex justify-center text-center text-sm font-bold leading-5 text-[#EB5E25] md:text-base md:leading-6">
                MEBI FARM HÂN HẠNH ĐÓN TIẾP QUÝ KHÁCH HÀNG VÀ ĐỐI TÁC CÙNG ĐỒNG HÀNH VÌ MỘT NGÀNH CHĂN NUÔI AN TOÀN - BỀN VỮNG!
              </p>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content10
