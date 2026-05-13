'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content32 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 32)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri2Container32.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Lòng đỏ hay lòng trắng trứng gà bổ dưỡng hơn?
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
                Tháng 1 06, 2026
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
              Trứng là một trong những thực phẩm “nhỏ mà có võ”: dễ chế biến,
              nhanh gọn và phù hợp với nhiều chế độ ăn. Nhưng câu hỏi phổ biến
              nhất vẫn là: <strong>ăn lòng đỏ hay lòng trắng trứng tốt hơn?</strong>{' '}
              Thực tế, mỗi phần đều có thế mạnh riêng và lựa chọn tối ưu phụ
              thuộc vào mục tiêu của bạn – giảm cân, tăng cơ hay bổ sung vi chất.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là thực phẩm giàu protein, axit béo không bão hòa đơn cùng
              nhiều vi chất như vitamin D, B12, biotin, riboflavin, selen,
              i-ốt… Protein phân bổ ở cả lòng trắng và lòng đỏ, trong khi lipid,
              vitamin và khoáng chất tập trung chủ yếu ở lòng đỏ.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lòng trắng trứng – “nguồn đạm sạch” của quả trứng
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu bạn đang ưu tiên giảm calo, tăng đạm hoặc muốn bữa ăn nhẹ
              bụng, lòng trắng là lựa chọn hợp lý.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng trắng gần như không chứa chất béo (khoảng 0,1g/100g), cung
              cấp khoảng 46 kcal/100g nhưng lại giàu protein với khoảng
              10,3g/100g – rất phù hợp cho người ăn kiêng hoặc tập luyện.
            </p>
          </div>

          <div className="flex justify-center ">
            <Image
              src={appImages.nutri1Container32}
              alt="Lòng đỏ hay lòng trắng trứng gà bổ dưỡng hơn?"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lòng đỏ trứng – “kho dinh dưỡng” của quả trứng
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ thường bị “oan” vì liên quan đến chất béo và cholesterol.
              Tuy nhiên, đây lại là nơi tập trung nhiều vitamin và khoáng chất
              quan trọng cho cơ thể.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ chứa nhiều năng lượng hơn (khoảng 327 kcal/100g) do hàm
              lượng chất béo cao, đồng thời giàu đạm (13,6g/100g) và vượt trội
              về khoáng chất như canxi, sắt so với lòng trắng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, lòng đỏ còn là nguồn cung cấp vitamin D tự nhiên hiếm
              có, cùng lutein và zeaxanthin – những hợp chất hỗ trợ sức khỏe
              mắt và chức năng não bộ.
            </p>
          </div>

          <div className="flex justify-center">
            <Image
              src={appImages.nutri2Container32}
              alt="Lòng đỏ hay lòng trắng trứng gà bổ dưỡng hơn?"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vậy nên ăn phần nào?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không nhất thiết phải chỉ chọn lòng đỏ hoặc lòng trắng. Mỗi phần
              đều có lợi thế dinh dưỡng riêng, và cách ăn hợp lý nhất là dựa
              trên mục tiêu cá nhân.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu bạn đang giảm cân hoặc cần kiểm soát năng lượng, có thể tăng
              tỉ lệ lòng trắng. Ngược lại, nếu ưu tiên bổ sung vitamin và
              khoáng chất, đừng bỏ qua lòng đỏ.
            </p>
          </div>
          <div className="flex justify-center">
            <Image
              src={appImages.nutri3Container32}
              alt="Lòng đỏ hay lòng trắng trứng gà bổ dưỡng hơn?"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Tại sao nên chọn trứng gà Pinky Egg cho dinh dưỡng cơ thể?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà Pinky Egg được kiểm soát nghiêm ngặt từ chế độ ăn của
              gà, môi trường chăn nuôi đến quy trình làm sạch – đóng gói hiện
              đại, mang lại trải nghiệm ăn ngon và an tâm.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content32