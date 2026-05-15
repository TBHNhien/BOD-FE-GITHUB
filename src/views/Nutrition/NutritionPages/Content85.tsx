'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content85 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 85)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container63.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Lợi Ích Của Trứng Gà: Siêu Thực Phẩm Cho Sức Khỏe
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
                Tháng 09 16, 2025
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
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà từ lâu đã được coi là một trong những loại thực phẩm giàu
              dinh dưỡng bậc nhất. Mỗi quả trứng chứa một lượng lớn{' '}
              <span className="font-bold">protein chất lượng cao</span>,{' '}
              <span className="font-bold">chất béo lành mạnh</span>, cùng nhiều
              loại{' '}
              <span className="font-bold">
                vitamin và khoáng chất thiết yếu
              </span>{' '}
              như:
            </p>
            <ul className="ml-6 list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Vitamin A, B2, B5, B6, B12, D, K</li>
              <li>Phốt pho, selen, canxi, kẽm...</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dưới đây là những lợi ích nổi bật của trứng đối với sức khỏe:
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Tốt Cho Sức Khỏe Đôi Mắt
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chứa{' '}
              <span className="font-bold text-gray-800">zeaxanthin</span> và{' '}
              <span className="font-bold text-gray-800">lutein</span> – các chất
              chống oxy hóa mạnh, giúp bảo vệ mắt khỏi thoái hóa điểm vàng và
              đục thủy tinh thể. Ngoài ra,{' '}
              <span className="font-bold text-gray-800">vitamin A</span> trong
              trứng cũng rất cần thiết để duy trì thị lực tốt.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Hỗ Trợ Xương Chắc Khỏe và Tóc Bóng Mượt
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là nguồn cung cấp{' '}
              <span className="font-bold text-gray-800">
                vitamin D tự nhiên
              </span>
              , giúp tăng khả năng hấp thụ canxi – yếu tố quan trọng để xương
              chắc khỏe. Bên cạnh đó,{' '}
              <span className="font-bold text-gray-800">axit amin</span> và
              khoáng chất trong trứng còn hỗ trợ nuôi dưỡng tóc và móng khỏe
              mạnh.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Tăng Cường Chức Năng Não Bộ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold text-gray-800">Choline</span> – một
              dưỡng chất đặc biệt có trong trứng, đóng vai trò quan trọng trong
              việc xây dựng màng tế bào và hỗ trợ truyền tín hiệu thần kinh.
              Thiếu choline có thể gây suy giảm trí nhớ và ảnh hưởng đến hoạt
              động não.
            </p>
            <div className="flex w-full justify-center py-4">
              <Image
                src={appImages.nutri1Container63}
                alt="Trứng gà Pinky Egg sạch tươi an toàn - Hình 1"
                width={533}
                height={400}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Ảnh Hưởng Tích Cực Đến Cholesterol
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mặc dù trứng chứa cholesterol, nhưng nhiều nghiên cứu cho thấy{' '}
              <span className="font-bold text-gray-800">
                trứng không làm tăng cholesterol xấu (LDL)
              </span>{' '}
              trong máu. Ngược lại, chúng có thể{' '}
              <span className="font-bold text-gray-800">
                tăng cholesterol tốt (HDL)
              </span>
              , góp phần giảm nguy cơ mắc bệnh tim mạch.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              5. Bổ Sung Omega-3 Tự Nhiên
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng (đặc biệt là loại giàu omega-3) giúp cung cấp{' '}
              <span className="font-bold text-gray-800">axit béo omega-3</span>,
              hỗ trợ giảm triglyceride trong máu và cải thiện sức khỏe tim mạch.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              6. Hỗ Trợ Giảm Cân
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng giúp tạo cảm giác <span className="font-bold">no lâu</span>,
              hạn chế cảm giác thèm ăn, rất phù hợp cho người ăn kiêng hoặc muốn
              kiểm soát cân nặng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết Luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là một thực phẩm vừa ngon miệng vừa giàu dinh dưỡng. Tuy
              nhiên, để tận dụng tối đa lợi ích và bảo vệ sức khỏe, hãy{' '}
              <span className="font-bold">
                ăn trứng một cách hợp lý, đúng cách
              </span>{' '}
              và{' '}
              <span className="font-bold">
                phù hợp với tình trạng sức khỏe của từng người
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content85
