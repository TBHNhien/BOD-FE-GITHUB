'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content56 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 56)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container56.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Nên Ăn Trứng Vào Lúc Nào? - Thời Điểm Vàng Giúp Cơ Thể Hấp Thu Tốt
            Nhất
          </h1>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconCalendarDays}
                alt="time"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
              />
              <span className="text-xs text-[#737373] md:text-sm">
                Tháng 12 30, 2025
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconUser}
                alt="role"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
              />
              <span className="text-xs text-[#737373] md:text-sm">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          {/* Intro */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà không chỉ là một nguồn thực phẩm giàu dưỡng chất mà còn
              mang lại nhiều lợi ích cho sức khỏe, đặc biệt là hàm lượng protein
              cao, giúp duy trì và phát triển cơ bắp. Tuy nhiên, không phải ai
              cũng biết ăn trứng vào thời điểm nào trong ngày là tốt nhất để đạt
              được hiệu quả tối ưu cho sức khỏe. Cùng Mebi Farm tìm hiểu trong
              bài viết này nhé!
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Lợi ích */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lợi Ích Tuyệt Vời Từ Trứng Gà
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà giàu vitamin, khoáng chất và protein, giúp tăng cường tim
              mạch, cơ bắp, thị lực và trí não. Riêng Pinky Egg với hàm lượng
              dinh dưỡng cao còn giúp duy trì năng lượng và hỗ trợ kiểm soát cân
              nặng hiệu quả. Ăn trứng đúng thời điểm sẽ giúp bạn tối ưu các lợi
              ích này cho một cơ thể khỏe mạnh và tràn đầy sức sống.
            </p>

            {/* Buổi sáng */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Ăn Trứng Vào Buổi Sáng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bữa sáng là thời điểm lý tưởng để ăn trứng, đặc biệt phù hợp với
              những ai đang muốn giảm cân. Hàm lượng protein cao trong trứng
              giúp tạo cảm giác no lâu, giảm thèm ăn và hạn chế việc ăn vặt
              trong suốt buổi sáng. Không chỉ vậy, ăn trứng vào buổi sáng còn
              giúp ổn định đường huyết, cung cấp nguồn năng lượng bền vững và hỗ
              trợ cơ thể khởi động ngày mới một cách tỉnh táo, hiệu quả hơn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container56}
                alt="Nên Ăn Trứng Vào Lúc Nào - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Buổi tối */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Ăn Trứng Vào Buổi Tối
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu bạn khó ngủ hoặc muốn ngủ sâu hơn, ăn trứng vào buổi tối là
              lựa chọn tốt. Tryptophan trong trứng giúp tăng serotonin và
              melatonin — hai hormone hỗ trợ giấc ngủ. Ngoài ra, ăn trứng buổi
              tối còn giúp phát triển cơ nạc và hỗ trợ trao đổi chất.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container56}
                alt="Nên Ăn Trứng Vào Lúc Nào - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Ăn bao nhiêu */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Ăn Trứng Bao Nhiêu Là Đủ?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mặc dù trứng rất bổ dưỡng, nhưng việc tiêu thụ quá nhiều có thể
              không tốt cho sức khỏe. Dưới đây là lượng trứng khuyến nghị cho
              từng nhóm đối tượng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Người trưởng thành khỏe mạnh:</span>{' '}
                Có thể ăn 1–2 quả trứng mỗi ngày, 10 quả/1 tuần.
              </li>
              <li>
                <span className="font-bold">Người cao tuổi:</span> Khuyến nghị
                ăn 1 quả mỗi ngày nếu sức khỏe ổn định, hoặc điều chỉnh theo nhu
                cầu cá nhân.
              </li>
              <li>
                <span className="font-bold">Phụ nữ mang thai:</span> Mẹ bầu nên
                ăn từ 3–4 quả trứng mỗi tuần, hoặc điều chỉnh theo chỉ định của
                bác sĩ.
              </li>
              <li>
                <span className="font-bold">Trẻ em:</span> Trẻ từ 1–2 tuổi có
                thể ăn 3–4 quả trứng mỗi tuần, và khi trẻ từ 2 tuổi trở lên, có
                thể ăn tối đa 1 quả trứng mỗi ngày.
              </li>
            </ul>

            {/* Lưu ý */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Những Lưu Ý Khi Ăn Trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để tận dụng tối đa giá trị dinh dưỡng của trứng, bạn cần chú ý một
              số điểm sau:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">
                  Không uống trà ngay sau khi ăn trứng:
                </span>{' '}
                Protein trong trứng có thể tương tác với axit tannin trong trà,
                gây ảnh hưởng đến quá trình tiêu hóa.
              </li>
              <li>
                <span className="font-bold">Không ăn trứng đã để qua đêm:</span>{' '}
                Trứng luộc để lâu dễ bị biến chất và có thể gây hại cho sức
                khỏe.
              </li>
              <li>
                <span className="font-bold">
                  Tránh kết hợp trứng với một số thực phẩm:
                </span>{' '}
                Không nên ăn trứng cùng thịt thỏ, óc lợn, hoặc quả hồng, vì có
                thể gây rối loạn tiêu hóa.
              </li>
            </ul>

            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết Luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà <span className="font-bold">Pinky Egg từ Mebi Farm</span>{' '}
              là lựa chọn lý tưởng để cung cấp dinh dưỡng cho cơ thể. Ăn trứng
              vào buổi sáng giúp kiểm soát cân nặng và cung cấp năng lượng cho
              ngày mới, trong khi ăn vào buổi tối lại hỗ trợ giấc ngủ và phát
              triển cơ bắp. Cùng Mebi Farm chăm sóc sức khỏe của bạn từ những
              bữa ăn đầy đủ và lành mạnh!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content56
