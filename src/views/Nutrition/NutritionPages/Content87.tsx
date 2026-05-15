'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content87 = () => {
  const { isAppWebView } = useAppWebView()
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 87)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri3Container32.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Phát Hiện Tin Vui Cho Những Người Thích Ăn Trứng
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
                Tháng 08 27, 2025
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
              Một nghiên cứu mới đã bác bỏ quan niệm lâu nay rằng trứng có hại
              cho tim và tìm ra lượng trứng nên ăn mỗi ngày thực sự có thể cải
              thiện mức cholesterol.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là nguồn dinh dưỡng dồi dào, chứa nhiều vitamin, khoáng
              chất, chất chống oxy hóa, protein và chất béo lành mạnh. Nhưng
              chúng từ lâu đã bị chỉ trích vì có hàm lượng cholesterol tự nhiên
              cao.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều người lo ngại rằng trứng có thể làm tăng mức cholesterol
              trong máu và tăng nguy cơ mắc bệnh tim mạch - nguyên nhân hàng đầu
              gây tử vong. Nhưng ngày càng có nhiều bằng chứng cho thấy nguy cơ
              đó có thể không lớn như người ta từng nghĩ.
            </p>
          </div>

          <div className="flex flex-col gap-4 rounded-xl bg-blue-50 p-4 md:p-6">
            <h3 className="text-lg font-bold text-blue-800 md:text-xl">
              🍳 Nghiên cứu &ldquo;giải oan&rdquo; cho trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tác giả chính của nghiên cứu, <strong>tiến sĩ Jon Buckley</strong>
              , Giáo sư tại Đại học Nam Úc, cho biết: Trứng đúng là có hàm lượng
              cholesterol cao, nhưng lại ít chất béo bão hòa. Tuy nhiên, chính
              mức cholesterol trong trứng lại thường khiến mọi người nghi ngờ
              mức độ lành mạnh của nó.
            </p>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container32}
                alt="Nghiên cứu về lợi ích của trứng"
                width={600}
                height={400}
                className="rounded-lg border-4 border-white shadow-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để kiểm chứng, Giáo sư Buckley và các đồng nghiệp đã xem xét tác
              động độc lập của cholesterol trong chế độ ăn uống và chất béo bão
              hòa lên cholesterol xấu có thể tích tụ trong động mạch và làm tăng
              nguy cơ mắc bệnh tim và đột quỵ.
            </p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Họ đã tiến hành một nghiên cứu chéo, ngẫu nhiên, có đối chứng, bao
              gồm 61 người ở độ tuổi trung bình là 39 tuổi, có mức cholesterol
              LDL ban đầu, 5 mmol/L (mức an toàn). Những người tham gia được chỉ
              định 3 chế độ ăn có cùng lượng calo trong 5 tuần:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>2 quả trứng/ngày:</strong> Nhiều cholesterol, ít chất
                béo bão hòa.
              </li>
              <li>
                <strong>Không ăn trứng:</strong> Ít cholesterol nhưng thêm các
                thực phẩm giàu chất béo bão hòa.
              </li>
              <li>
                <strong>1 quả trứng/tuần:</strong> Thêm thực phẩm chứa nhiều
                cholesterol và nhiều chất béo bão hòa.
              </li>
            </ul>

            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Kết quả bất ngờ: Ăn 2 quả trứng mỗi ngày thực sự có thể giúp giảm
              mức cholesterol xấu và giảm nguy cơ mắc bệnh tim!
            </p>
          </div>

          {!isAppWebView && (
            <div className="text-xs italic text-gray-500 md:text-sm">
              <p>Theo trang tin y khoa Medical Xpress.</p>
              <p>
                Nguồn:{' '}
                <a
                  href="https://thanhnien.vn/day-thuc-su-la-tin-vui-cho-nguoi-thich-an-trung-185250720233744847.htm"
                  className="text-blue-500 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Báo Thanh Niên
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content87
