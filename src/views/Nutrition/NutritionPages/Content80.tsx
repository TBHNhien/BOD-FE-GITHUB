'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content80 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 80)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container65.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng Gà Pinky – “Người Bạn Đồng Hành” Lý Tưởng Trong Chế Độ Eat
            Clean Và Giảm Cân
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
                Tháng 09 24, 2025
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong hành trình hướng đến một lối sống lành mạnh, không thể thiếu
              yếu tố quan trọng nhất:{' '}
              <span className="font-bold">dinh dưỡng sạch và cân bằng</span>.
              Trong đó, <span className="font-bold">trứng gà sạch</span> đang
              ngày càng được yêu thích và lựa chọn nhiều hơn bởi những người ăn
              Eat Clean, Eat Healthy hoặc đang thực hiện chế độ giảm cân.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vì sao trứng gà sạch lại được đánh giá cao đến vậy? Hãy cùng tìm
              hiểu.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              I. Vì sao trứng gà Pinky là lựa chọn hàng đầu trong chế độ ăn lành
              mạnh?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không phải ngẫu nhiên mà trứng được mệnh danh là{' '}
              <span className="font-bold">“siêu thực phẩm”</span>. Một quả trứng
              gà (khoảng 60g) chứa:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                ~6g <span className="font-bold">protein chất lượng cao</span>,
                dễ hấp thu
              </li>
              <li>Vitamin A, D, B2, B12</li>
              <li>Choline – dưỡng chất quan trọng cho trí não</li>
              <li>
                Khoảng <span className="font-bold">70 – 80 calo/quả</span>, phù
                hợp với chế độ kiểm soát năng lượng
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đối với <span className="font-bold">trứng gà Pinky</span>, ưu điểm
              còn vượt trội hơn:
            </p>
            <ul className="ml-2 flex list-inside list-none flex-col gap-1 text-sm leading-5 md:text-base md:leading-6">
              <li>✅ Không sử dụng chất cấm trong quá trình sản xuất.</li>
              <li>✅ Đảm bảo vệ sinh trong quá trình nuôi và thu hoạch</li>
              <li>
                ✅ Chất lượng lòng đỏ, lòng trắng đồng đều – giúp chế biến món
                ăn chuẩn vị hơn
              </li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Vì vậy, trứng gà Pinky là lựa chọn an toàn và dinh dưỡng, rất phù
              hợp cho người ăn kiêng, người tập gym, người cần ăn sạch để kiểm
              soát cân nặng hoặc phòng tránh bệnh tật.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              II. Hàm lượng đạm cao – Ít calo – Tốt cho cả bữa chính và bữa phụ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi giảm cân, việc quan trọng là{' '}
              <span className="font-bold">
                giảm calo nhưng vẫn phải đủ chất
              </span>
              . Và trứng là lựa chọn &ldquo;đáng đồng tiền&rdquo; vì:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Cung cấp protein giúp no lâu</span>,
                giảm cảm giác thèm ăn vặt
              </li>
              <li>
                Hỗ trợ <span className="font-bold">giữ cơ</span> trong quá trình
                giảm mỡ
              </li>
              <li>Dễ chế biến nhanh – phù hợp với người bận rộn</li>
              <li>Ăn được vào bữa sáng, bữa phụ, sau tập...</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo nghiên cứu, những người ăn trứng vào buổi sáng thường có{' '}
              <span className="font-bold">
                lượng calo tiêu thụ trong ngày thấp hơn
              </span>{' '}
              so với nhóm ăn bánh mì hoặc đồ ngọt.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              III. Gợi ý các món giảm cân từ trứng gà Pinky – Đơn giản nhưng
              hiệu quả
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dưới đây là một vài món ăn nhẹ nhàng nhưng bổ dưỡng, dễ thực hiện:
            </p>

            <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2 rounded-lg bg-orange-50 p-4">
                <h3 className="font-bold text-[#EB5E25]">
                  1. Trứng luộc – món ăn “quốc dân” trong Eat Clean
                </h3>
                <p className="ml-2 text-sm">
                  2 quả trứng luộc + 1 lát bánh mì đen + 1 trái bơ hoặc cà chua
                  <br />
                  Cung cấp đạm – chất béo tốt – chất xơ
                </p>
              </div>
              <div className="flex flex-col gap-2 rounded-lg bg-orange-50 p-4">
                <h3 className="font-bold text-[#EB5E25]">
                  2. Salad trứng gà sạch & rau củ
                </h3>
                <p className="text-sm">
                  Trứng luộc thái lát
                  <br />
                  Rau xà lách, dưa leo, cà chua, ức gà hoặc cá ngừ
                  <br />
                  Rưới dầu ô liu và chanh thay vì sốt béo
                </p>
              </div>
            </div>

            <div className="my-4 flex w-full flex-col items-center justify-center gap-2">
              <Image
                src={appImages.nutri1Container65}
                alt="Chế biến món ngon cùng Trứng gà Pinky"
                width={533}
                height={400}
                className="rounded-lg shadow-md"
              />
              <span className="text-sm italic text-gray-500">
                Thơm ngon và bổ dưỡng cùng Trứng gà Pinky
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2 rounded-lg bg-orange-50 p-4">
                <h3 className="font-bold text-[#EB5E25]">
                  3. Trứng hấp rau củ (phiên bản &ldquo;&ldquo;no dầu
                  mỡ&rdquo;&rdquo;)
                </h3>
                <p className="text-sm">
                  Đánh trứng với nấm, cà rốt, bông cải hấp
                  <br />
                  Hấp cách thủy cho đến khi chín mềm
                  <br />
                  Có thể thêm một chút muối hồng hoặc nước tương ít natri
                </p>
              </div>
              <div className="flex flex-col gap-2 rounded-lg bg-orange-50 p-4">
                <h3 className="font-bold text-[#EB5E25]">
                  4. Bánh trứng yến mạch
                </h3>
                <p className="text-sm">
                  1 quả trứng + 2 thìa yến mạch + ½ quả chuối
                  <br />
                  Trộn đều và chiên trên chảo chống dính (không dầu)
                  <br />
                  Món ăn sáng lành mạnh, giàu năng lượng
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border-l-4 border-[#EB5E25] bg-[#F8F9FA] p-6 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-xl">
              IV. Kết luận: Một quả trứng sạch – Một bước tiến đến sức khỏe
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuyển sang dùng trứng gà sạch không chỉ là thay đổi nguyên liệu,
              mà còn là{' '}
              <span className="font-bold">
                thay đổi tư duy về ăn uống an toàn và lành mạnh
              </span>
              . Dù giá cao hơn trứng thường một chút, nhưng cái bạn nhận lại là:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm font-medium leading-5 md:text-base md:leading-6">
              <li>Sự yên tâm khi ăn mỗi ngày</li>
              <li>Dinh dưỡng chất lượng cao</li>
              <li>
                Tăng hiệu quả trong giảm cân, giữ dáng và nâng cao thể lực
              </li>
            </ul>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content80
