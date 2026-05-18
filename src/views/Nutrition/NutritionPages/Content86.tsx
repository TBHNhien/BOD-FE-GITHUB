'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content86 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 86)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container62.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng PINKY – Nhỏ Bé Nhưng Đầy Dinh Dưỡng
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
              Bạn có biết? Mỗi quả{' '}
              <span className="font-bold">trứng PINKY</span> chứa “kho báu” các
              dưỡng chất thiết yếu, mang đến hàng loạt lợi ích tuyệt vời cho sức
              khỏe:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                💪 Crôm (Cr)
              </h3>
              <p className="text-sm md:text-base">
                Hỗ trợ chuyển hóa đường, chất béo và đạm; giúp kiểm soát đường
                huyết, hỗ trợ người tiểu đường và giảm nguy cơ kháng insulin.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                ⚡ Histidin
              </h3>
              <p className="text-sm md:text-base">
                Axit amin thiết yếu tham gia sản xuất histamine, quan trọng cho
                miễn dịch, tiêu hóa và thần kinh, giúp phục hồi tổn thương mô.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                🏋️‍♂️ Isoleucin & Leucin
              </h3>
              <p className="text-sm md:text-base">
                Hỗ trợ xây dựng và sửa chữa cơ bắp, điều hòa đường huyết và cung
                cấp năng lượng dồi dào cho các hoạt động thể chất.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                🦴 Lysin
              </h3>
              <p className="text-sm md:text-base">
                Giúp cơ thể hấp thu canxi tốt hơn, hỗ trợ hình thành collagen,
                tăng cường hệ miễn dịch và sản xuất hormone.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                🛡️ Methionin
              </h3>
              <p className="text-sm md:text-base">
                Giúp giải độc gan, bảo vệ tế bào khỏi tổn thương oxy hóa và hỗ
                trợ sản xuất các phân tử quan trọng cho sức khỏe.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                🧠 Phenylalanin
              </h3>
              <p className="text-sm md:text-base">
                Tiền chất của các chất dẫn truyền thần kinh, giúp cải thiện tâm
                trạng, trí nhớ và khả năng tập trung cao độ.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                ✨ Threonin
              </h3>
              <p className="text-sm md:text-base">
                Quan trọng cho cấu trúc collagen và elastin, hỗ trợ sức khỏe làn
                da, mô liên kết và duy trì hệ miễn dịch.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">
                😴 Tryptophan
              </h3>
              <p className="text-sm md:text-base">
                Tiền chất của serotonin và melatonin, giúp cải thiện giấc ngủ,
                ổn định tâm trạng và giảm lo âu hiệu quả.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Image
              src={appImages.nutri1Container62}
              alt="Sản phẩm trứng gà Pinky Egg dinh dưỡng"
              width={600}
              height={400}
              className="rounded-lg"
            />
            <p className="text-xs italic text-gray-500">
              Trứng gà Pinky Egg – Lựa chọn dinh dưỡng cho mọi lứa tuổi
            </p>
          </div>

          <div className="rounded-lg bg-orange-50 p-6 text-center">
            <p className="text-base font-bold text-[#EB5E25] md:text-xl">
              ✅ Một quả trứng mỗi ngày – Nguồn năng lượng tự nhiên, tốt cho cả
              gia đình!
            </p>
            <div className="mt-4 flex justify-center gap-2 text-sm text-gray-400">
              <span>#dinhduong</span>
              <span>#loiich</span>
              <span>#trungga</span>
              <span>#pinkyegg</span>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content86
